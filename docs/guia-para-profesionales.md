# Guía para profesionales que revisan Lumi

Gracias por revisar Lumi. Esta guía explica en unos minutos qué es, cómo probarlo y cómo enviar sus comentarios.

## Qué es Lumi

Lumi es una herramienta web de **apoyo** a la evaluación de rasgos asociados a TDAH y TEA. Tiene tres partes:

- **Isla Brillante**, para niños y niñas de 6 a 12 años: cinco minijuegos basados en tareas conocidas (go/no-go, flanker, bloques de Corsi, reconocimiento de emociones y seguimiento de mirada), unos 15 minutos.
- **Mirador**, para adultos: cuestionarios de a una pregunta (PHQ-9, GAD-7, escalas propias y una plantilla para el ASRS v1.1) y dos tareas breves opcionales.
- **El panel**, donde cada persona tiene un perfil con sus sesiones, su evolución y las hipótesis y diagnósticos que registra el profesional.

## Qué no es

- **No diagnostica.** No entrega diagnósticos ni probabilidades. Para PHQ-9, GAD-7 y ASRS muestra el rango publicado por sus autores, como orientación.
- **No está validado.** Las tareas y escalas propias no tienen normas por edad ni puntos de corte. Solo describen lo que hizo la persona en esa sesión.
- **No tiene indicador de TEA.** No incluye un tamizaje de autismo con punto de corte, y el nivel de apoyo es siempre un juicio clínico.
- **No reemplaza** la entrevista clínica, los instrumentos estandarizados ni su criterio.

## Qué le pedimos en esta etapa

Pruébelo usted mismo, como si fuera la persona evaluada y como profesional, y use los **datos de ejemplo** del panel. Le pedimos **no aplicarlo a pacientes ni a niños o niñas reales** todavía, porque no tiene aprobación ética ni validación.

Nos interesa su opinión sobre el contenido, el lenguaje, la forma de aplicarlo y la utilidad del informe.

## Cómo abrirlo

- Ábralo en el enlace que le compartieron. No necesita instalar nada ni crear cuentas.
- Para Isla Brillante conviene una tablet o un celular. Mirador y el panel funcionan en cualquier dispositivo.
- Los datos quedan solo en el navegador de ese dispositivo. Nada se envía por internet. Si borra los datos del navegador o usa modo incógnito, se pierden.

## Cómo hacer una sesión de prueba

1. Abra el **panel** y cree una persona. Use un **código**, nunca un nombre ni un RUT, más mes y año de nacimiento y motivo de consulta.
2. Desde su perfil, elija **Isla Brillante** o **Mirador**. Ambos permiten elegir qué partes se aplican. Isla Brillante tiene una versión corta de unos 5 minutos.
3. Responda o juegue. En Isla Brillante, el botón **Adulto** (arriba a la derecha) se mantiene presionado para pausar o salir, así el niño no lo activa sin querer.
4. Al terminar se abre el informe para el profesional. Se puede descargar en HTML, CSV o JSON.
5. Vuelva al perfil para ver el resumen, la evolución y el espacio de hipótesis y diagnósticos.

Para ver cómo se ve un perfil con varias sesiones, en **Datos y respaldo** cargue los datos de ejemplo: tres personas ficticias.

## Qué mirar en el informe

**Isla Brillante**

- Resultados por estación: errores, tiempos de reacción y su variabilidad, amplitud de memoria, precisión por emoción y por tipo de clave.
- **Cambio a lo largo de la tarea:** si el desempeño cae entre el inicio y el final.
- **Calidad de los datos:** toques fuera del objetivo y salidas de la aplicación, que pueden invalidar una estación.
- **Pauta de observación:** espacio para anotar la conducta durante el juego. No tiene puntaje.

**Mirador**

- Si la persona marcó el ítem 9 del PHQ-9, el informe abre con una **alerta destacada**. La persona ya vio números de ayuda en pantalla, pero nadie recibe un aviso en tiempo real.
- PHQ-9 y GAD-7: puntaje total y rango publicado.
- Escalas propias: respuestas y promedios por dominio, sin punto de corte. Sirven para orientar la entrevista.
- **Cómo respondió:** tiempo por pregunta, respuestas muy rápidas, cambios de respuesta y preguntas sin responder.

**Panel**

- **Vista orientativa por instrumento:** en qué rango quedan los instrumentos con regla publicada, con su fuente.
- **Evolución:** un gráfico por medida a lo largo de las sesiones.
- **Hipótesis y diagnósticos:** lo registra solo el profesional, con su sistema y código (CIE-11, CIE-10 o DSM-5-TR).

## Cómo enviar sus comentarios

Envíelos por el medio que le indicó quien le compartió Lumi. **No incluya datos de pacientes** en ellos.

Puede copiar esta pauta y responder lo que le parezca útil:

```
Nombre y área profesional:
Dispositivo y navegador que usó:
Partes que probó (Isla Brillante, Mirador, panel):

1. ¿Para qué decisión clínica concreta le serviría cada módulo?
2. ¿Qué tareas, escalas o preguntas sobran? ¿Cuáles faltan?
3. ¿Las instrucciones y el lenguaje son adecuados para la edad y para población chilena? Indique cuáles cambiaría.
4. ¿El informe le entrega lo que necesita? ¿Qué agregaría o quitaría?
5. ¿La vista orientativa del panel es clara y prudente en su redacción?
6. ¿Qué protocolo usa su institución ante riesgo suicida? ¿La alerta del PHQ-9 se ajusta a él?
7. ¿Haría falta una versión para informantes (familia, colegio, pareja)?
8. Problemas técnicos que encontró (qué pantalla, qué hizo, qué pasó):
9. Otros comentarios:
```

Más detalle sobre cada parte está en la carpeta `docs` del repositorio: [modulos.md](modulos.md), [panel.md](panel.md), [limites-conocidos.md](limites-conocidos.md), [privacidad-y-seguridad.md](privacidad-y-seguridad.md) y [validacion.md](validacion.md).
