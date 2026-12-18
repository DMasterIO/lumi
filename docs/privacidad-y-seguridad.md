# Privacidad y seguridad

## Dónde quedan los datos

- Lumi no tiene servidor, base de datos ni cuentas. Todo ocurre en el navegador del dispositivo donde se abre.
- Ninguna respuesta, tiempo de reacción ni resultado se envía por internet.
- El profesional ingresa un **código**, no el nombre de la persona. Los formularios lo piden así.
- El panel guarda perfiles, sesiones y registros clínicos en el navegador, en IndexedDB (base `lumi`). Se pueden borrar por persona o por completo desde **Datos y respaldo**.
- Usados sin perfil, los módulos pueden guardar sesiones en el almacenamiento local (`localStorage`), como en la versión 0.1. Es opcional y se marca al iniciar.
- El respaldo del panel es un archivo JSON con datos clínicos. Hay que guardarlo como una ficha clínica.
- Para calcular datos de ejemplo o resumir sesiones importadas, el panel abre los módulos en un marco oculto de la misma carpeta. Todo ocurre en el dispositivo.
- Los perfiles piden mes y año de nacimiento, no la fecha completa, y el repositorio solo contiene datos ficticios.
- El informe se descarga como archivo (HTML, CSV o JSON). Desde ese momento, su resguardo queda a cargo del profesional, como cualquier ficha clínica.

### Única conexión externa

Las páginas de los módulos cargan sus tipografías desde Google Fonts. Esa petición no lleva datos de la sesión, pero sí expone a Google la dirección IP del dispositivo y que se abrió la página. Si se quiere eliminar toda conexión externa, basta con alojar las tipografías junto al proyecto o usar las del sistema. La página de inicio de Lumi ya usa tipografías del sistema.

### Recomendaciones de uso

- Usar un dispositivo del profesional o de la institución, no uno compartido con la familia.
- En dispositivos compartidos, no marcar "Guardar los resultados en este navegador" o borrar las sesiones al terminar.
- Guardar los archivos descargados donde la institución guarda sus fichas clínicas.
- Un estudio de validación debería revisar el cumplimiento de la normativa chilena de protección de datos personales y de derechos de los pacientes antes de usar datos reales.

## Alerta de seguridad del PHQ-9 (ítem 9)

El ítem 9 del PHQ-9 pregunta por pensamientos de que estaría mejor muerto o de hacerse daño. Mirador lo trata así:

1. Si la persona marca cualquier respuesta mayor que "Ningún día", aparece de inmediato una pantalla de apoyo, antes de seguir.
2. Esa pantalla le dice que su profesional lo va a ver, que no tiene que pasar por esto sin compañía, y le da dos números de Chile:
   - **\*4141**: Línea de Prevención del Suicidio. Gratis y confidencial, todos los días a toda hora, desde cualquier celular. (Verificado en minsal.cl en diciembre de 2026.)
   - **131**: SAMU, ambulancia de urgencia.
   - Si está en otro país, le indica llamar al número de emergencias local.
3. La persona puede elegir seguir con el cuestionario o parar ahí.
4. El informe del profesional muestra una **alerta destacada al inicio**, con la respuesta marcada.
5. En el panel, la alerta aparece en la lista de personas y en el perfil hasta que el profesional la marca como revisada, con fecha y nota opcional.

Lo que esta alerta **no** hace:

- No avisa a nadie en tiempo real. Si la persona responde sola, el profesional se entera cuando abre el informe. Por eso Mirador debería aplicarse con el profesional disponible durante o justo después de la sesión.
- No reemplaza una evaluación del riesgo suicida.

Conviene que el equipo revisor defina el protocolo de su institución para estos casos y, si aplica, adapte los números a su país.
