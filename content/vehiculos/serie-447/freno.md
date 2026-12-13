---
title: "Freno"
summary: "Servicio, auxilio, urgencia, estacionamiento, hilo de lazo e indicadores."
order: 1
tags: []
---

La U.T. tiene: freno eléctrico mixto (recuperación y reostático), freno neumático de disco, y freno de estacionamiento (zapatas en coches motores, disco en el remolque), accionado por muelle acumulador con aflojamiento neumático.

## Freno de servicio

Tipo analógico, mando electroneumático: señal codificada en anchura de impulsos (**PWM**) y depresión en tubería de freno automático (compatible UIC), distribuidor **C3W**.

Un disco por rueda en los coches motores, dos por eje en el coche remolque. Se aplica con el manipulador principal; combinado con el freno eléctrico, al que complementa o sustituye según necesidad. Si falla el panel de mando de freno del coche conductor, se puede pasar el control al panel del otro coche motor con el **conmutador de freno de auxilio y cambio de panel**.

- Deceleración ≤ 0,7 m/s²: el freno eléctrico de los coches motores da todo el esfuerzo. Si falla parcial o totalmente, el neumático de cada coche lo complementa.
- Deceleración > 0,7 m/s²: el eléctrico se complementa con el neumático del coche **remolque**, hasta 1 m/s².
- Los coches motores frenan eléctrica y/o neumáticamente; el remolque solo neumáticamente, y solo para demandas superiores al **75%** del total.
- Por debajo de ~5 km/h queda anulado el freno eléctrico: solo esfuerzo neumático.

### Tres canales de control

- **Canal I** — freno de servicio básico, a través del decodificador PWM. Se usa en UT sencillo o acoplada con otra 447.
- **Canal II** — a través de la TFA. Conmuta automáticamente al acoplar con una UT 446; marcha con freno de auxilio; detecta anomalía en Canal I; presión del Canal II superior al Canal I.
- **Canal III** — freno totalmente neumático, a través del distribuidor UIC. En este canal **no existe freno eléctrico**.

La conmutación entre los tres canales es automática.

**Decodificador PWM**: manda la orden eléctrica a los paneles 24 (control de freno C3W) y 26 (mando TFA). En caso de fallo, se produce frenado de urgencia. Señaliza **CODIFICA** en el SCI.

## Freno de auxilio

En caso de fallo del freno de servicio, tras comprobar el fallo en los dos paneles de freno de la unidad, se elige freno de servicio con el selector del pupitre. Se pasa a controlar directamente la presión de la TFA; para tener freno eléctrico hay que situar el regulador tracción-freno en posición de frenado.

## Freno de urgencia

Solo actúa el freno neumático: deceleración de **1,2 m/s²**. Corta tracción y freno eléctrico. Se aplica:
- Pulsando el mando directo (seta), a la derecha del puesto de conducción.
- Llevando el manipulador a fondo hacia el maquinista (posición E).
- Con el inversor en "0" estando el manipulador en reposo "0".

⚠️ La seta pone directamente la TFA al exterior.

## Freno de estacionamiento

Los acumuladores de resorte aplican el freno en el bloque de cada eje de los coches motores, y en la mitad de los discos del coche remolque. Se acciona con el selector situado en el panel frontal de cabina, sobre el pupitre.

🚨 **Como medida de seguridad, el freno de estacionamiento se aplica automáticamente al enclavar la caja de interruptores del pupitre.**

🚨 **El freno de estacionamiento no puede aflojarse automáticamente con presión de aire en la TDP menor de 5 kg/cm².**

## Hilo de lazo de freno

Circuito/cadena de seguridad que recorre toda la UT, encargado de establecer el freno de servicio y el canal de urgencia de freno cuando todos sus elementos están en estado correcto. Su objetivo es excitar el **Relé de Urgencia (1K30)** y las **EV de Urgencia 27G**.

La anulación del hilo de lazo puentea todos los sistemas de seguridad, **excepto** los del Hombre Muerto, ASFA, manipulador principal, inversor en "0" y seta de urgencia de la cabina habilitada.

### By-pass hilo de lazo de freno

Se anula con el pulsador de "by-pass" del panel superior de pupitre. Operativo en parado (V < 3 km/h) y con el mando de puertas en "cerrado". Queda registrado en el SCI 3 (terminal de cabina) y señalizado en el propio pulsador y en las lámparas del pupitre.

⚠️ Se recomienda circular con la máxima precaución, a **velocidad inferior a 50 km/h**.

Cada vez que la UT se pare y se accione el mando de apertura de puertas, se deshace el circuito de by-pass.

## Indicadores de freno de servicio y de estacionamiento

Uno por coche: los dos extremos para el freno de servicio de cada bogie, y el central para el freno de estacionamiento de ese coche.

- Servicio: **verde** (aflojado) / **rojo** (apretado).
- Estacionamiento: **verde** (aflojado) / **blanco** (apretado o desconocido — se tiene en cuenta al condenar el freno de estacionamiento).

Combinaciones posibles: servicio apretado + estacionamiento aflojado; servicio y estacionamiento aflojados; servicio apretado + estacionamiento aflojado/desconocido; servicio aflojado + estacionamiento apretado/desconocido.

## Anulación del freno de estacionamiento (panel 27, bogie)

- **Por avería eléctrica**, o por falta de presión en la TDP que impida su afloje (acoplado a otra unidad sin alimentación eléctrica): actuar sobre la electroválvula **27L**.
- **Por avería mecánica de la 27L, o falta de aire en la TDP (causa más común)**: actuar sobre la llave de aislamiento **27I** y tirar de los trinquetes de cada bogie, dejando a todo el coche sin freno de estacionamiento. En el **coche remolque**, como comparte un solo cilindro para servicio y estacionamiento, antes de tirar de los trinquetes hay que cerrar también las llaves de anulación del freno de servicio — ese coche queda también sin freno de servicio.

Las llaves de aislamiento del freno de servicio de cada bogie están en el mismo panel (amarillo); para anular el freno de servicio de un bogie, cerrar su válvula de aislamiento.
