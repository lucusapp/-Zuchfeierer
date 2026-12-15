---
title: "Características generales"
summary: "Composición, numeración, lados y equipos por coche."
order: -1
tags: []
meta:
  fabricante: "CAF (mecánica y auxiliares) / Siemens (eléctrico de potencia y control) — construidos por ADtranz, hoy Bombardier, CAF y Siemens"
  composicion: "M+R+M (coche motor impar + coche remolque + coche motor par)"
  tension: "3.000 V CC"
  longitud_ut: "75,993 m"
  velocidad_max: "120 km/h (tipo 120 A)"
  deceleracion_urgencia: "1,2 m/s²"
  acoplamiento: "hasta 4 UT en múltiple"
  sucesora_de: "Serie 446"
---

> ⚠️ **Nota del manual original:** este documento es un archivo vivo, basado en la documentación en vigor y en la experiencia de los maquinistas que lo trabajan. No tiene valor reglamentario.

## Qué es

183 trenes en circulación en Cercanías de Madrid, Barcelona, Valencia y Murcia/Alicante. Cada tren son tres coches: dos motores en los extremos y un remolque en el centro. El acceso a cada coche se hace por 3 plataformas por lateral, con puertas automáticas de doble hoja tipo encajable-deslizante, estribos móviles y paso libre de 1.300 mm.

## Composición y coches

- **Coche remolque (R)**: solo ejes portadores.
- **Coches motores (impar y par)**: 2 bogies por coche, 2 ejes por bogie → 8 motores de tracción **asíncronos** en total, uno por eje.
- **SIBAS**: equipo electrónico de control y protección de motores y convertidores de tracción.
- Si se aísla el freno de servicio de un coche, el porcentaje de frenado baja y la velocidad máxima pasa a **110 km/h**.
- Freno de los coches motores: cilindro de freno de servicio + cilindro de freno de estacionamiento por resorte acumulador (zapatas). Freno neumático de disco.
- Freno del coche remolque: un solo cilindro para servicio (neumático) y estacionamiento (resorte acumulador), mediante válvula selectora. Discos.

## Numeración

La numeración de la UT la da el **coche remolque** (NCR = número de unidad).

- Número Coche Motor Par (NCMP) = NCR × 2
- Número Coche Motor Impar (NCMI) = NCR × 2 − 1 = NCMP − 1

Ejemplo: unidad 37 (= nº de remolque) → motor par 74, motor impar 73. Remolque 121 → motor par 242, motor impar 241.

## Lados (izquierda/derecha)

- En un **coche motor**, el lado lo da el propio pupitre de conducción.
- En el **coche remolque**, el lado lo determina el **coche motor impar** (su cabina, aunque esté en el otro extremo).

## Equipos por coche

**Coche remolque** (equipos no redundantes, más los dos pantógrafos):
- Pantógrafo nº 1 y nº 2.
- Disyuntor.
- Batería.
- Compresor (principal).
- Compresor auxiliar (gorrinillo).
- Armarios de BT: magnetotérmicos de estos equipos, integral del compresor, equipo **EMERCON**, pulsador de actuación forzada del gorrinillo (mantenido).

**Coches motores** (equipos redundantes, uno por coche):
- Convertidor Principal (de Tracción) y Convertidor Auxiliar (estático).
- 8 motores de tracción asíncronos (4 por coche, configuración Bo'Bo').
- Pupitre de conducción.
- Armarios de BT: magnetotérmicos, integral del ventilador del convertidor, selector del seccionador de convertidor (CCOS).

## Convertidores y EMERCON

Cada coche motor lleva dos convertidores: el **Principal (de Tracción)** y el **Auxiliar (estático)**. El Auxiliar cuelga del Principal a través del circuito intermedio: **si falla el Auxiliar, el Principal sigue funcionando; si falla el Principal, el Auxiliar también deja de funcionar.**

- **Convertidor Principal**: alimenta los motores de tracción de su coche, y entrega alimentación (a 2.400 Vcc) al Auxiliar de su propio coche.
- **Convertidor Auxiliar**: da servicio a batería, compresor, aire acondicionado e iluminación. Cada uno alimenta a un coche y medio — entre los dos queda alimentada toda la unidad:
  - **Batería** → auxiliar del coche motor **PAR**.
  - **Compresor** → auxiliar del coche motor **IMPAR**.

**EMERCON**: en caso de avería de un convertidor, hace que el convertidor superviviente del mismo tipo (en el otro coche motor) asuma las cargas de toda la unidad. El Auxiliar es el más importante de los dos para poder circular: si no entra su EMERCON se pierde la batería o el compresor y no se puede circular; si falla el Principal y entra el EMERCON, se puede seguir circulando con tracción reducida.

**Consecuencias según qué falle:**
- **Cae un Principal** (y con él, su Auxiliar): con EMERCON, el otro grupo asume el coche y medio perdido → **tracción reducida al 50%**, y sobre el papel 50% menos de iluminación y climatización.
- **Cae el Auxiliar del coche motor PAR** y no entra el EMERCON: se pierde la batería (en 10–20 minutos). No se puede circular.
- **Cae el Auxiliar del coche motor IMPAR** y no entra el EMERCON: se pierde el compresor → baja la TDP → frenado de urgencia al llegar a menos de 6,5 kg/cm². No se puede circular.
- Si se abre el **Disyuntor extrarrápido**, no se puede circular aunque vaya en doble composición.

**Confirmar que ha entrado el EMERCON**: en el SCI deben aparecer juntas **B: CONVERTI** y **S: EMERCON**. Si además cae el convertidor principal, aparece también **B: TRACCIÓN**. Una avería de convertidor también puede aparecer como **CON SIBAS**.

## Tensiones de la unidad

- Alimentación: **3.000 Vcc**.
- Servicios auxiliares: **380 Vca**.
- Corriente de control: **72 Vcc** (los magnetotérmicos son de control).
- El circuito de captación de catenaria (pantógrafo y disyuntor) se establece en el **coche remolque** y se distribuye a los coches motores.

## Otros datos generales

- El cuadro de lámparas es independiente del SCI: al acoplar otra UT puede faltar información de la unidad de cola (últimos tres coches) en el SCI, pero las lámparas sí la marcan.
- Se puede circular con el estribo fuera, salvo el estribo PMR: si no se recoge, **impide la tracción**.
- El ahorro de energía está **desactivado** en la 447.
- Velocidad prefijada: ajustable entre **13–15 km/h y 120 km/h**.
- Al quitar el alumbrado de viajeros, se quitan también las luces de cola.

## CESIS y velocímetro

- El **CESIS** (ordenador del tren) recibe la información del velocímetro (el TRU). La anulación del Hombre Muerto está en el CESIS, debajo del pupitre.
- Si la aguja del velocímetro está por debajo del cero (normalmente un imán la mantiene en cero o más), el CESIS se ha estropeado o apagado.
- Si la luz superior derecha del velocímetro está en rojo, el CESIS no está registrando → dar **inútil** la unidad.
- Si solo se ilumina el recuadro verde en amarillo: memoria al 90% o avería leve del sistema.
- En un cambio de cabina correcto se iluminan la luz superior derecha (ámbar) y la superior izquierda (verde). Si no se iluminan ambas, se ha dejado la maneta metida en la otra cabina. Pasado un tiempo tras el cambio, debe apagarse al menos la luz roja (superior derecha).

## Señalinos de freno

Tres señalinos por coche: dos para el freno de servicio de cada bogie y uno para el de estacionamiento.
- Freno de servicio: **verde** (aflojado) / **rojo** (apretado).
- Freno de estacionamiento: **verde** (aflojado) / **blanco** (indefinido: apretado o sin alimentación de la electroválvula).

## Lazo de tracción

Compuesto por: estribo PMR, DASS, puertas abiertas.
