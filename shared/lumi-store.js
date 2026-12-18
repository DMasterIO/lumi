/*
 * Lumi · almacenamiento local compartido
 *
 * Guarda personas evaluadas, sesiones de los módulos y registros clínicos del
 * profesional en IndexedDB, dentro del navegador. No hay servidor ni envío por
 * internet. Isla Brillante, Mirador y el panel usan este archivo; si no está,
 * los módulos funcionan solos como antes.
 *
 * Almacenes:
 *   profiles  { id, code, birth (AAAA-MM), reason, professional, notes, createdAt, updatedAt, demo }
 *   sessions  { id, profileId, module ('isla'|'mirador'), startedAt, finishedAt, complete,
 *               summary, data, alertReviewed, updatedAt, demo }
 *   records   { id, profileId, kind ('hipotesis'|'diagnostico'|'descartado'|'nota'),
 *               condition, code, system, date, basis, sessionIds, author, createdAt, updatedAt, demo }
 */
(function () {
  'use strict';
  const DB_NAME = 'lumi';
  const DB_VERSION = 1;
  const STORES = ['profiles', 'sessions', 'records'];
  const FORMAT = 'lumi-respaldo';
  let dbp = null;

  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { reject(new Error('Este navegador no permite guardar datos locales.')); return; }
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch (e) { reject(e); return; }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('profiles')) db.createObjectStore('profiles', { keyPath: 'id' }).createIndex('code', 'code');
        if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', { keyPath: 'id' }).createIndex('profileId', 'profileId');
        if (!db.objectStoreNames.contains('records')) db.createObjectStore('records', { keyPath: 'id' }).createIndex('profileId', 'profileId');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('No se pudo abrir el almacenamiento local.'));
      req.onblocked = () => reject(new Error('Cierra otras pestañas de Lumi y vuelve a intentar.'));
    });
    dbp.catch(() => { dbp = null; });
    return dbp;
  }

  function tx(store, mode, fn) {
    return open().then(db => new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      let out;
      t.oncomplete = () => resolve(out);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error || new Error('Operación cancelada'));
      const r = fn(t.objectStore(store));
      if (r && 'onsuccess' in r) r.onsuccess = () => { out = r.result; };
    }));
  }
  const getAll = store => tx(store, 'readonly', s => s.getAll());
  const byIndex = (store, index, key) => tx(store, 'readonly', s => s.index(index).getAll(key));
  const get = (store, id) => tx(store, 'readonly', s => s.get(id));
  const put = (store, obj) => tx(store, 'readwrite', s => s.put(obj)).then(() => obj);
  const del = (store, id) => tx(store, 'readwrite', s => s.delete(id));

  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const nowIso = () => new Date().toISOString();
  const clone = o => JSON.parse(JSON.stringify(o));

  /* Edad en años cumplidos a una fecha, desde AAAA-MM (se asume el día 15). */
  function ageAt(birth, when) {
    if (!birth || !/^\d{4}-\d{2}$/.test(birth)) return null;
    const [y, m] = birth.split('-').map(Number);
    const d = when ? new Date(when) : new Date();
    let a = d.getFullYear() - y;
    if (d.getMonth() + 1 < m || (d.getMonth() + 1 === m && d.getDate() < 15)) a--;
    return a >= 0 && a < 130 ? a : null;
  }

  const LumiStore = {
    version: 1,
    uid,
    ageAt,
    ready() { return open().then(() => true); },

    /* ---- personas ---- */
    listProfiles: () => getAll('profiles'),
    getProfile: id => get('profiles', id),
    saveProfile(p) {
      const o = Object.assign({}, p);
      o.id = o.id || uid('p');
      o.code = String(o.code || '').trim();
      if (!o.code) return Promise.reject(new Error('Falta el código.'));
      o.createdAt = o.createdAt || nowIso();
      o.updatedAt = nowIso();
      return put('profiles', o);
    },
    async deleteProfile(id) {
      const [ss, rr] = await Promise.all([byIndex('sessions', 'profileId', id), byIndex('records', 'profileId', id)]);
      await Promise.all(ss.map(s => del('sessions', s.id)).concat(rr.map(r => del('records', r.id))));
      await del('profiles', id);
    },

    /* ---- sesiones ---- */
    listSessions: () => getAll('sessions'),
    sessionsOf: profileId => byIndex('sessions', 'profileId', profileId),
    getSession: id => get('sessions', id),
    putSession: s => put('sessions', Object.assign({}, s, { updatedAt: nowIso() })),
    deleteSession: id => del('sessions', id),
    /* Lo usan los módulos: guarda el objeto completo de la sesión y su resumen. */
    async saveModuleSession(module, data, summary) {
      if (!data || !data.profileId) return null;
      const prev = await get('sessions', data.id);
      const rec = {
        id: data.id, profileId: data.profileId, module,
        startedAt: data.startedAt, finishedAt: data.finishedAt || (summary && summary.complete ? nowIso() : null),
        complete: !!(summary && summary.complete), summary: summary || null, data: clone(data),
        alertReviewed: prev ? prev.alertReviewed || null : null, demo: !!data.lumiDemo, updatedAt: nowIso()
      };
      if (prev && prev.finishedAt && !rec.finishedAt) rec.finishedAt = prev.finishedAt;
      return put('sessions', rec);
    },

    /* ---- registros clínicos del profesional ---- */
    recordsOf: profileId => byIndex('records', 'profileId', profileId),
    saveRecord(r) {
      const o = Object.assign({}, r);
      o.id = o.id || uid('r');
      o.createdAt = o.createdAt || nowIso();
      o.updatedAt = nowIso();
      return put('records', o);
    },
    deleteRecord: id => del('records', id),

    /* ---- respaldo ---- */
    async exportAll(profileId) {
      const profiles = profileId ? [await get('profiles', profileId)].filter(Boolean) : await getAll('profiles');
      const ids = new Set(profiles.map(p => p.id));
      const sessions = (await getAll('sessions')).filter(s => ids.has(s.profileId));
      const records = (await getAll('records')).filter(r => ids.has(r.profileId));
      return { format: FORMAT, version: 1, exportedAt: nowIso(), app: 'Lumi', profiles, sessions, records };
    },
    /* Une un respaldo con lo que hay. Si un elemento existe, gana el más reciente. */
    async importAll(json) {
      const d = typeof json === 'string' ? JSON.parse(json) : json;
      if (!d || d.format !== FORMAT || !Array.isArray(d.profiles)) throw new Error('El archivo no es un respaldo de Lumi.');
      const n = { profiles: 0, sessions: 0, records: 0 };
      for (const store of STORES) {
        for (const item of d[store] || []) {
          if (!item || typeof item.id !== 'string') continue;
          if (store !== 'profiles' && typeof item.profileId !== 'string') continue;
          const cur = await get(store, item.id);
          if (cur && String(cur.updatedAt || '') > String(item.updatedAt || '')) continue;
          await put(store, item); n[store]++;
        }
      }
      return n;
    },
    async clearDemo() {
      for (const store of STORES) { const all = await getAll(store); await Promise.all(all.filter(x => x.demo).map(x => del(store, x.id))); }
    },
    async clearAll() { for (const store of STORES) await tx(store, 'readwrite', s => s.clear()); }
  };

  window.LumiStore = LumiStore;
})();
