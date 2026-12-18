# Lumi

Lumi es una herramienta web de apoyo a la evaluación de TDAH y TEA. Reúne dos módulos:

| Módulo | Para quién | Qué hace |
|---|---|---|
| [Isla Brillante](isla-brillante/index.html) | Niños y niñas de 6 a 12 años | Cinco minijuegos basados en tareas conocidas de la neuropsicología, guiados por el personaje Lumi. |
| [Mirador](mirador/index.html) | Personas adultas | Cuestionarios de a una pregunta, con pausas, letra grande y lectura en voz alta, más dos tareas breves opcionales. |

El [panel de personas](panel/index.html) reúne a cada persona evaluada con sus sesiones de ambos módulos, su evolución, una vista orientativa por instrumento y las hipótesis y diagnósticos que registra el profesional. La página de inicio ([index.html](index.html)) presenta todo.

**Estado:** prototipo, versión 0.2 (diciembre de 2026). No ha pasado por un estudio de validación.

## Lo que Lumi es y lo que no es

- Lumi **apoya** al profesional (psicología, terapia ocupacional, educación diferencial, psiquiatría, neurología): ordena observaciones, respuestas y tiempos para sumarlos a una evaluación clínica completa.
- Lumi **no diagnostica**. No entrega diagnósticos ni probabilidades. Para los instrumentos con regla publicada (PHQ-9, GAD-7, ASRS v1.1 parte A) muestra en qué rango quedan los resultados y cita la fuente, como orientación pendiente de validación profesional. Sus tareas y escalas propias no tienen normas por edad ni puntos de corte. Los diagnósticos los registra el profesional.
- Lumi **no reemplaza** la entrevista clínica, los instrumentos estandarizados ni el criterio de quien evalúa.
- El informe está escrito **para el profesional**, no para la persona evaluada ni su familia.

## Cómo usarlo

No necesita instalación ni cuentas. Conviene servir la carpeta con un servidor web simple (por ejemplo `python3 -m http.server` y abrir `http://localhost:8000`) o publicarla como sitio estático, para que el panel y los módulos compartan el almacenamiento del navegador.

1. Abre el panel y crea una persona con un **código** (no su nombre), su mes y año de nacimiento y el motivo de consulta.
2. Desde su perfil, aplica Isla Brillante o Mirador. La sesión queda guardada en su perfil.
3. La persona responde o juega. En Isla Brillante, el botón Adulto se mantiene presionado para pausar o salir.
4. Al final, el profesional ve el informe, que también se puede descargar en HTML, CSV o JSON, y vuelve al perfil para ver la evolución.

Los módulos siguen funcionando sueltos, sin perfil. Para conocer el panel sin datos reales, **Datos y respaldo** carga tres personas ficticias con sesiones simuladas. Detalles en [docs/panel.md](docs/panel.md).

## Documentación para validación

| Documento | Contenido |
|---|---|
| [docs/guia-para-profesionales.md](docs/guia-para-profesionales.md) | Guía corta para quienes revisan Lumi: qué es, cómo probarlo, qué mirar en el informe y cómo enviar comentarios. |
| [docs/pendientes-para-validacion.md](docs/pendientes-para-validacion.md) | Lo que falta antes de la revisión y antes de un estudio, y quién lo hace. |
| [docs/panel.md](docs/panel.md) | Perfiles, evolución, vista orientativa por instrumento, registros clínicos y respaldo. |
| [docs/modulos.md](docs/modulos.md) | Qué mide cada tarea y cada escala, qué registra y en qué se basa. |
| [docs/instrumentos-y-licencias.md](docs/instrumentos-y-licencias.md) | Estado de licencia de cada instrumento incluido o considerado. |
| [docs/privacidad-y-seguridad.md](docs/privacidad-y-seguridad.md) | Dónde quedan los datos, la alerta del ítem 9 del PHQ-9 y recomendaciones de uso. |
| [docs/limites-conocidos.md](docs/limites-conocidos.md) | Limitaciones técnicas y metodológicas conocidas. |
| [docs/validacion.md](docs/validacion.md) | Qué necesitaría un estudio de validación y preguntas para el equipo revisor. |

## Estructura

```
index.html              Página de inicio de Lumi
panel/                  Panel de personas: perfiles, evolución y registros clínicos
shared/                 Estilos comunes y almacenamiento en el navegador (IndexedDB)
isla-brillante/         Módulo para niños (un archivo HTML autocontenido)
mirador/                Módulo para adultos (un archivo HTML autocontenido)
docs/                   Documentación para validación
```

Los dos módulos funcionan también como páginas sueltas: no dependen de la página de inicio ni entre sí. Si encuentran el panel en la misma carpeta, guardan cada sesión en el perfil de la persona.

## Licencia

Este repositorio todavía no tiene una licencia de código elegida. Mientras no la tenga, todos los derechos quedan reservados por su autor. Los instrumentos de terceros mantienen sus propias condiciones (ver [docs/instrumentos-y-licencias.md](docs/instrumentos-y-licencias.md)).
