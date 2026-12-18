# Pendientes antes de la validación

Lista de lo que le falta a Lumi para presentarlo a profesionales. Revisada el 18 de diciembre de 2026, sobre la versión 0.2.

Se separa en dos momentos:

- **Primera ronda de revisión.** Profesionales prueban Lumi ellos mismos, con datos de ejemplo, y opinan sobre contenido, lenguaje y uso. No se aplica a pacientes. Corresponde a la etapa de validez de contenido de [validacion.md](validacion.md).
- **Antes de usarlo con personas reales.** Lo que haría falta para un estudio con pacientes, niños o adultos.

Cada punto dice quién lo puede hacer: **Claude** (cambios en el código o en los documentos), **César** (decisiones y pruebas propias) o **un profesional** (juicio clínico o ético).

## Para la primera ronda de revisión

### Lo puede hacer Claude

- [ ] **Quitar la conexión a Google Fonts.** Isla Brillante y Mirador cargan sus tipografías desde Google. Alojarlas en el repositorio elimina la única conexión externa y hace que funcionen sin internet.
- [ ] **Registrar el dispositivo también en Mirador.** Isla Brillante guarda navegador, tamaño de pantalla y si es táctil. Mirador guarda solo el tamaño y si es táctil. Igualarlos ayuda a interpretar los tiempos.
- [ ] **Mostrar la versión en cada pantalla de inicio e informe**, y dejar un registro de cambios (`CHANGELOG.md`), para que cada comentario se pueda ligar a una versión.
- [ ] **Etiquetar la versión que se envía** (por ejemplo `v0.2.0`) para que todos los revisores vean lo mismo aunque el código siga cambiando.
- [ ] **Completar las referencias** de [modulos.md](modulos.md). La de pruebas de rendimiento continuo (Conners) está incompleta.
- [ ] **Plantilla de comentarios** para que los revisores respondan lo mismo (incluida al final de [guia-para-profesionales.md](guia-para-profesionales.md)).

### Lo tiene que hacer César

- [ ] **Decidir si se suma el AQ-10** (tamizaje de autismo en adultos). Sin él, Lumi no tiene ningún indicador de TEA. Si se suma, hay que revisar antes su licencia.
- [ ] **Pegar los ítems oficiales del ASRS v1.1** en Mirador, o dejar dicho en la guía que esa parte se revisa como plantilla vacía.
- [ ] **Probar en celulares y tablets reales**, al menos un Android y un iPhone o iPad. Hasta ahora todo se probó en navegadores simulados. Qué mirar: que Isla Brillante se vea completa en vertical y horizontal, que el botón Adulto responda al mantenerlo presionado, que la lectura en voz alta tenga voz en español, y que el panel vea las sesiones de los módulos.
- [ ] **Confirmar que el sitio publicado carga.** El repositorio tiene GitHub Pages activado (dmasterio.github.io/lumi). No se pudo abrir desde el entorno de Claude. Es la forma más simple de que los revisores lo prueben sin instalar nada.
- [ ] **Elegir licencia del código.** Mientras no haya una, todos los derechos quedan reservados. Para un repositorio público que se comparte con profesionales conviene decidirlo.
- [ ] **Definir por dónde llegan los comentarios** (correo, formulario). Los issues de GitHub son públicos en este repositorio, así que no sirven para nada que mencione pacientes.
- [ ] **Elegir a quiénes se envía.** Idealmente al menos una persona de cada área: psicología infantil, psicología o psiquiatría de adultos, terapia ocupacional y educación diferencial.

### Lo tiene que hacer un profesional

En la primera ronda, esto es justamente lo que se les pide:

- [ ] Revisar si las instrucciones y el lenguaje son adecuados para cada edad y para población chilena.
- [ ] Revisar la redacción de la vista orientativa del panel y de los informes.
- [ ] Opinar qué tareas o escalas sobran y cuáles faltan.
- [ ] Decir para qué decisión clínica concreta le serviría cada módulo.

## Antes de usarlo con personas reales

### Lo puede hacer Claude

- [ ] **Exportación consolidada para análisis:** un CSV con todas las sesiones de un estudio, una fila por sesión y medida.
- [ ] **Borradores de consentimiento informado y asentimiento**, para que el equipo y el comité los ajusten.
- [ ] Ajustar textos, tareas o escalas según lo que digan los revisores.

### Lo tiene que hacer César

- [ ] Encontrar un equipo o institución que patrocine el estudio.
- [ ] Decidir si Lumi se publica como sitio fijo para el estudio o se instala en dispositivos de la institución.

### Lo tiene que hacer un profesional o el equipo del estudio

- [ ] Aprobación de un comité ético científico acreditado.
- [ ] Protocolo institucional ante respuestas positivas en el ítem 9 del PHQ-9 (ver [privacidad-y-seguridad.md](privacidad-y-seguridad.md)).
- [ ] Confirmar en su fuente oficial la licencia de cada instrumento (ver [instrumentos-y-licencias.md](instrumentos-y-licencias.md)).
- [ ] Revisar los estudios chilenos del PHQ-9 y el GAD-7 antes de interpretar sus rangos en Chile.
- [ ] Revisar el cumplimiento de la normativa chilena de protección de datos y derechos de los pacientes.
- [ ] Diseñar el estudio: confiabilidad, validez convergente y de criterio, datos normativos (ver [validacion.md](validacion.md)).
