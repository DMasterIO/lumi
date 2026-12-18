# Panel de personas

El panel (`panel/index.html`) reúne en un solo lugar a cada persona evaluada, sus sesiones de Isla Brillante y de Mirador, su evolución y los registros clínicos del profesional.

## Perfiles

- Cada persona tiene un perfil con un **código** (no su nombre ni su RUT), mes y año de nacimiento, motivo de consulta y profesional a cargo.
- Una misma persona puede tener sesiones de los dos módulos. Desde el perfil se abre cada módulo ya ligado a ella (`?perfil=`), y el resultado se guarda solo en su perfil.
- La edad se calcula en cada sesión con el mes de nacimiento. El perfil indica si cada módulo está pensado para esa edad: Isla Brillante para 6 a 12 años, Mirador desde los 16.

## Pestañas del perfil

| Pestaña | Qué muestra |
|---|---|
| Resumen | Vista orientativa por instrumento, hipótesis y diagnósticos vigentes, sesiones recientes y el último resultado por área. |
| Evolución | Un gráfico por medida a lo largo de las sesiones, con el punto de corte cuando el instrumento lo tiene, y la tabla de valores. |
| Sesiones | Todas las sesiones, con su informe. Permite retomar una sesión de Mirador sin terminar y agregar sesiones desde un archivo JSON de los módulos. |
| Hipótesis y diagnósticos | Lo que registra el profesional: hipótesis en estudio, diagnósticos con su sistema y código (CIE-11, CIE-10 o DSM-5-TR), descartes y notas, con fecha, autor, fundamento y sesiones de respaldo. |

## Vista orientativa por instrumento

Está marcada como **orientativa, pendiente de validación profesional**. Para cada instrumento con regla publicada dice en qué rango quedan los resultados y nombra la fuente:

| Instrumento | Regla que se muestra | Fuente |
|---|---|---|
| PHQ-9 | Bandas de severidad (mínima, leve, moderada, moderadamente severa, severa) y punto de corte de 10 | Kroenke, Spitzer y Williams, 2001 |
| GAD-7 | Bandas de severidad y punto de corte de 10 | Spitzer y colegas, 2006 |
| ASRS v1.1, parte A | 4 o más respuestas en zona sombreada | Kessler y colegas, 2005 |

Las tareas y pautas propias de Lumi no tienen punto de corte. La vista solo señala las áreas con promedio más alto, para orientar la entrevista.

### Por qué no indica "TEA nivel 1"

Lumi no incluye todavía un instrumento de tamizaje de autismo con punto de corte publicado y licencia de uso, así que no puede decir si se alcanza un umbral de TEA. Además, el nivel de apoyo (1, 2 o 3 del DSM-5-TR) es un juicio clínico de una evaluación especializada: ningún puntaje de tamizaje lo determina. El panel lo explica en el resumen y deja el diagnóstico, con su nivel, como registro del profesional.

Si se quiere un indicador de TEA, el camino es sumar un instrumento con licencia (por ejemplo AQ-10 para adultos, o SCQ o SRS-2 para niños, según su licencia) y mostrar su regla publicada igual que las de arriba.

## Alertas

Cuando una sesión de Mirador marca el ítem 9 del PHQ-9, el perfil y la lista de personas muestran una alerta hasta que el profesional la marca como revisada. Queda registrada la fecha y, si se escribe, qué se hizo.

## Datos y respaldo

- Todo se guarda en el navegador, en IndexedDB (base `lumi`). No hay servidor.
- **Respaldo:** descarga un archivo JSON con todas las personas, o una sola desde su perfil. Al importar, los datos se suman y, si un elemento ya existe, se conserva la versión más reciente.
- **Sesiones anteriores:** las sesiones que los módulos guardaban por su cuenta (versión 0.1) se pueden pasar al panel; se agrupan por código.
- **Datos de ejemplo:** tres personas ficticias con sesiones simuladas, marcadas como ejemplo y fáciles de quitar.

## Cómo calcula el panel

El cálculo de cada medida vive en su módulo. Para generar datos de ejemplo o resumir sesiones importadas, el panel abre el módulo en un marco oculto de la misma carpeta (`?ejemplo=` y `?resumir=`). Nada sale del navegador.

## Cómo abrirlo

Conviene servir la carpeta desde un servidor web (por ejemplo `python3 -m http.server` dentro de la carpeta y abrir `http://localhost:8000`) o publicarla en un sitio estático. Abierto como archivo (`file://`), algunos navegadores, como Firefox, separan el almacenamiento de cada página y el panel no ve lo que guardan los módulos.
