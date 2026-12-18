# Hacia la validación

Este documento resume lo que necesitaría un estudio de validación de Lumi y deja preguntas abiertas para el equipo revisor. Es una propuesta de partida, no un protocolo.

## Qué se puede validar

Lumi se presenta como herramienta de **apoyo** a la evaluación. Lo razonable es validarlo para ese uso: que sus medidas sean confiables, que se relacionen con lo que dicen medir y que aporten información útil al profesional. Validarlo como herramienta diagnóstica sería otro estudio, más exigente, y podría cambiar su clasificación regulatoria como software de uso sanitario.

## Etapas sugeridas

1. **Validez de contenido.** Un panel de profesionales (psicología, terapia ocupacional, educación diferencial, psiquiatría infantil y de adultos) revisa cada tarea, ítem e instrucción. Se puede usar un índice de validez de contenido o un método Delphi.
2. **Comprensión y aceptabilidad.** Entrevistas cognitivas y pilotaje con niños, niñas y adultos para revisar si entienden las instrucciones, cuánto demoran, qué les cansa y qué les gusta. Incluye el punto de vista de personas neurodivergentes.
3. **Confiabilidad.**
   - Consistencia interna de las escalas propias de Mirador (alfa u omega por dominio).
   - Estabilidad test-retest de tareas y escalas, con un intervalo de 2 a 4 semanas.
   - Comparación entre dispositivos (tablet, celular, computador) para los tiempos de reacción.
4. **Validez convergente y discriminante.** Comparar las medidas de Lumi con instrumentos de referencia aplicados por el equipo:
   - Niños: CPT estandarizado, escalas de TDAH para padres y profesores, pruebas de memoria de trabajo, evaluación de TEA estandarizada.
   - Adultos: ASRS completo, entrevista diagnóstica de TDAH en adultos, escalas de rasgos autistas, PHQ-9 y GAD-7 ya incluidos.
5. **Validez de criterio.** Comparar grupos con diagnóstico confirmado por evaluación clínica completa (TDAH, TEA, ambos) con un grupo de comparación, y estimar la capacidad de las medidas para distinguirlos (curvas ROC). Solo después de esta etapa tendría sentido proponer puntos de corte.
6. **Datos normativos locales.** Muestras por tramo de edad para poder ubicar un resultado respecto de su grupo.

## Requisitos éticos y de datos

- Aprobación de un comité ético científico acreditado.
- Consentimiento informado de adultos y de padres o tutores, y asentimiento de niños y niñas.
- Protocolo para respuestas positivas en el ítem 9 del PHQ-9 (ver [privacidad-y-seguridad.md](privacidad-y-seguridad.md)).
- Plan de manejo de datos acorde a la normativa chilena de protección de datos personales: los archivos descargados se guardan con código, separados de la identidad.

## Cambios técnicos probables antes de un estudio

- Alojar las tipografías localmente para eliminar la única conexión externa.
- Registrar en el archivo exportado el modelo de dispositivo, el navegador y el tamaño de pantalla, para controlar su efecto en los tiempos.
- Congelar una versión numerada de cada módulo durante el estudio, para que todas las personas respondan exactamente lo mismo.
- Exportación consolidada para análisis (un CSV por estudio con todas las sesiones).

## Preguntas para el equipo revisor

1. ¿Para qué decisión clínica concreta debería servir cada módulo?
2. ¿Qué tareas o escalas sobran y cuáles faltan?
3. ¿Las instrucciones y el lenguaje son adecuados para la edad y para población chilena?
4. ¿Qué instrumentos de referencia tiene disponibles el equipo para comparar?
5. ¿Qué protocolo de seguridad usa su institución ante riesgo suicida?
6. ¿Se necesita una versión para informantes (familia, colegio, pareja)?
