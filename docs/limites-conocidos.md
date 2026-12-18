# Límites conocidos

## Metodológicos

- **Sin validación.** Ninguna tarea ni escala propia ha sido probada en una muestra. No hay datos de confiabilidad ni de validez.
- **Sin normas ni puntos de corte.** Los resultados de las tareas y de las escalas propias no se pueden comparar con un grupo de referencia. Solo describen el desempeño de la persona en esa sesión.
- **PHQ-9 y GAD-7 en versión EE. UU.** Usan el texto oficial en español de EE. UU. Existen estudios chilenos de sus propiedades psicométricas (por ejemplo, Saldivia y colegas, 2019, *Revista Médica de Chile*, 147(1), para el PHQ-9 en atención primaria) que conviene revisar antes de interpretar en población chilena.
- **ASRS sin ítems incluidos.** El profesional tiene que pegar el texto oficial para usarlo.
- **Caras dibujadas.** El reconocimiento de emociones de Isla Brillante usa dibujos propios, no fotografías estandarizadas. Su dificultad no está calibrada.
- **La tarea de mirada no mide atención conjunta espontánea.** Mide si el niño sigue una clave de mirada cuando se le pide, comparado con una flecha.
- **Escalas propias amplias.** Las escalas de Mirador mezclan rasgos asociados a TDAH, TEA y regulación emocional para orientar la entrevista. No distinguen entre condiciones.
- **Sin versión para informantes.** No hay cuestionarios para familia, colegio o pareja.
- **Efecto de la presentación como juego.** El formato de juego puede cambiar la motivación y el desempeño respecto de la versión clásica de cada tarea. Eso es parte de lo que un estudio tendría que medir.

## Técnicos

- **Precisión de tiempos.** Los tiempos de reacción se miden en el navegador. Dependen del dispositivo, la pantalla táctil y la carga del sistema, con un margen del orden de una o dos actualizaciones de pantalla (aproximadamente 16 a 33 ms). Comparar personas evaluadas en dispositivos distintos agrega ruido.
- **Lectura en voz alta.** Usa la voz del sistema operativo. La voz y el acento cambian según el dispositivo, y algunos no tienen voz en español.
- **Pruebas hechas hasta ahora.** Mirador se recorrió completo en un navegador automatizado, en tamaños de celular y de escritorio, salvo la tarea de atención, que se vio solo en su práctica. Isla Brillante se probó con una simulación del navegador (jsdom), sin revisión visual en un navegador real. Falta probar ambos en tablets y celulares reales de distintas marcas.
- **Almacenamiento local.** Si el navegador borra sus datos o se usa en modo incógnito, las sesiones guardadas se pierden. El archivo descargado es el respaldo.
- **Archivos únicos.** Cada módulo es un solo archivo HTML grande. Es fácil de distribuir, pero cuesta más de revisar y mantener que un proyecto separado en partes.
