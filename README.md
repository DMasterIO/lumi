# Lumi

Lumi es una herramienta web de apoyo a la evaluación de TDAH y TEA. Reúne dos módulos:

| Módulo | Para quién | Qué hace |
|---|---|---|
| [Isla Brillante](isla-brillante/index.html) | Niños y niñas de 6 a 12 años | Cinco minijuegos basados en tareas conocidas de la neuropsicología, guiados por el personaje Lumi. |
| [Mirador](mirador/index.html) | Personas adultas | Cuestionarios de a una pregunta, con pausas, letra grande y lectura en voz alta, más dos tareas breves opcionales. |

La página de inicio ([index.html](index.html)) presenta ambos módulos.

**Estado:** prototipo, versión 0.1 (diciembre de 2026). No ha pasado por un estudio de validación.

## Lo que Lumi es y lo que no es

- Lumi **apoya** al profesional (psicología, terapia ocupacional, educación diferencial, psiquiatría, neurología): ordena observaciones, respuestas y tiempos para sumarlos a una evaluación clínica completa.
- Lumi **no diagnostica**. No entrega diagnósticos, probabilidades ni etiquetas. Sus tareas y escalas propias no tienen normas por edad ni puntos de corte.
- Lumi **no reemplaza** la entrevista clínica, los instrumentos estandarizados ni el criterio de quien evalúa.
- El informe está escrito **para el profesional**, no para la persona evaluada ni su familia.

## Cómo usarlo

No necesita instalación, servidor ni cuentas. Cada módulo es un solo archivo HTML.

1. Abre `index.html`, `isla-brillante/index.html` o `mirador/index.html` en un navegador actual (Chrome, Edge, Safari o Firefox). En tablet o celular funciona en vertical y en horizontal.
2. El profesional completa la sesión con un **código** de la persona (no su nombre), la edad y el contexto.
3. La persona responde o juega. En Isla Brillante, el botón Adulto se mantiene presionado para pausar o salir.
4. Al final, el profesional ve el informe y lo puede descargar en HTML, CSV o JSON.

Para probar sin datos reales, cada módulo tiene un **informe de ejemplo** con datos simulados.

## Documentación para validación

| Documento | Contenido |
|---|---|
| [docs/modulos.md](docs/modulos.md) | Qué mide cada tarea y cada escala, qué registra y en qué se basa. |
| [docs/instrumentos-y-licencias.md](docs/instrumentos-y-licencias.md) | Estado de licencia de cada instrumento incluido o considerado. |
| [docs/privacidad-y-seguridad.md](docs/privacidad-y-seguridad.md) | Dónde quedan los datos, la alerta del ítem 9 del PHQ-9 y recomendaciones de uso. |
| [docs/limites-conocidos.md](docs/limites-conocidos.md) | Limitaciones técnicas y metodológicas conocidas. |
| [docs/validacion.md](docs/validacion.md) | Qué necesitaría un estudio de validación y preguntas para el equipo revisor. |

## Estructura

```
index.html              Página de inicio de Lumi
isla-brillante/         Módulo para niños (un archivo HTML autocontenido)
mirador/                Módulo para adultos (un archivo HTML autocontenido)
docs/                   Documentación para validación
```

Los dos módulos funcionan también como páginas sueltas: no dependen de la página de inicio ni entre sí.

## Licencia

Este repositorio todavía no tiene una licencia de código elegida. Mientras no la tenga, todos los derechos quedan reservados por su autor. Los instrumentos de terceros mantienen sus propias condiciones (ver [docs/instrumentos-y-licencias.md](docs/instrumentos-y-licencias.md)).
