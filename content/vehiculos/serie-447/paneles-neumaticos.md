---
title: "Paneles neumáticos"
summary: "Coche motor y coche remolque, lado izquierdo y derecho, y procedimiento de puesta a tierra."
order: 4
tags: []
meta:
  layout: "secciones"
---

## Coche motor — interior cabina

Un único panel neumático, en el lado derecho del maquinista, bajo el pupitre: condena neumática de espejos retrovisores, silbato y bocina, los dos espejos retrovisores, y el enganche.

## Coche motor — exterior, identificación de paneles

Cinco paneles por lateral/coche, numerados:
1. Panel Auxiliar.
2. Panel Freno C3W.
3. Panel Freno de Bogie.
4. Panel Levantapantógrafo.
5. Panel Mando TFA.

## Coche motor — lado izquierdo

- **Llave de anulación general de estribos "B9"**: anula todos los estribos del coche.
- **Llave de anulación suspensión (F-6)**: anula el aire a las balonas de la suspensión secundaria. Con una balona condenada, velocidad máxima **80 km/h**.
- **Panel 26** (mando TFA): genera la TFA según la orden de freno. En el panel de TFA están los **areneros** (rojo) — el coche remolque no tiene areneros.
  - Electroválvula de arenado 26-A.
  - Llave aislamiento arenado bogie I / II: 26-B.
  - Electroválvula selectora carga TFA convertidor/freno de auxilio: 26-Z.
  - Electroválvula corte panel de mando: 26-L.
  - Electroválvula corte panel de auxilio: 26-J.
- **Válvula de corte/neutro/TFA (amarilla, 26L)**: electroválvula de corte. Se calza accionando la ruedecilla de la parte superior, hasta dejarla excitada — una de las tres que se calzan (junto con la de estacionamiento 27L y la de emergencia 27G) para remolcar la unidad sin batería cuando no es otra 447 (sin tensión de control por botonera).

## Coche motor — lado derecho

- **Panel 24** (control de freno + C3W, motor): llave aislamiento "ON/OFF" distribuidor C3W (**24-D**), llave aislamiento depósito auxiliar (**24-K**), electroválvula anulación freno analógico (**24-L**). ⚠️ **Este panel no se toca.**
- **Panel 27** (freno de bogie): llave aislamiento freno bogie I y II (**27-A**), llave aislamiento TDP (**27-I**), electroválvula freno de estacionamiento (**27-L**), electroválvula freno de urgencia (**27-G**).

Las llaves de aislamiento del freno de servicio de cada bogie están en este panel (amarillo); para anular el freno de servicio de un bogie, cerrar la válvula de ese bogie.

![Panel 27 con los componentes marcados: dos llaves de volante (aislamiento freno bogie I y II), una válvula de tapa ovalada (aislamiento TDP), y dos electroválvulas gemelas (freno de estacionamiento 27-L y freno de urgencia)](vehiculos/serie-447/panel-27-freno-bogie.webp)

Identificación de cada recuadro:

- 🟥 Rojo: **electroválvula freno de urgencia (27-G)**. *(a contrastar)* Figura por error la leyenda "24L" (del Panel 24) en la carcasa, cuando en realidad es la 27-G.
- 🟩 Verde: **electroválvula freno de estacionamiento (27-L)**.
- 🟦 Azul: *(a contrastar)* **llave aislamiento TDP (27-I)**.
- 🟨 Amarillo (izquierda): *(a contrastar)* **llave aislamiento freno bogie I (27-A)**.
- 🟨 Amarillo (derecha): *(a contrastar)* **llave aislamiento freno bogie II (27-A)**.

## Identificación del lado (coche remolque)

![Identificación lado del coche remolque: según el coche motor impar quede a la izquierda o a la derecha del coche remolque, el lado izquierdo/derecho de toda la unidad se invierte](vehiculos/serie-447/identificacion-lado-coche-remolque.webp)

El lado del coche remolque lo determina la posición del **coche motor impar**: si el coche motor impar queda al lado derecho del remolque, ese extremo de la unidad es el lado derecho (y el coche motor par queda a la izquierda); si el coche motor impar queda al lado izquierdo, es al revés.

## Coche remolque — lado izquierdo

- Cofre de seccionadores de alta: **PANS1** (seccionador pantógrafo 1), **PANS2** (seccionador pantógrafo 2), seccionador de puesta a tierra, caja de llaves, válvula de tres vías.
- Panel levantapantógrafos: llave de aislamiento pantógrafo I (**H-9**), llave de aislamiento pantógrafo II (**H-9**) — llaves de **condena neumática de los pantógrafos**.

## Puesta a tierra

1. Apagar la unidad (procedimiento de parada).
2. Sacar la maneta de conexión de batería y llevarla consigo (hace falta para desbloquear las llaves de puesta a tierra).
3. Bajar de la unidad e ir al **coche remolque intermedio, lado izquierdo** (el lado lo determina el coche motor impar).
4. Abrir el cofre de seccionadores de alta (rojo).
5. Con la maneta de conexión de batería/desenclavamiento de levas, introducirla en el cuadradillo de la placa inferior derecha, para desbloquear la llave de la válvula de tres vías (recuadro amarillo).
6. Girar la maneta hacia abajo para desbloquear la llave de la válvula de tres vías. Desbloqueada, girar la llave hacia arriba y liberarla sacándola hacia afuera. Sacar también la maneta.
7. Llevar las dos llaves extraídas a la placa superior: la maneta a la parte superior derecha, la llave de la válvula de tres vías a la parte inferior.
8. Girar hacia abajo la maneta para poder girar hacia arriba la llave de la válvula de tres vías. Al girarla, la unidad queda puesta a tierra; se puede recuperar la maneta.

⚠️ **Tras poner a tierra la unidad, esperar al menos 5 minutos antes de manipular con seguridad cualquier equipo de alta tensión** (p. ej. los seccionadores de pantógrafos, junto a la puesta a tierra) — es el tiempo estimado para que los condensadores se descarguen por completo.

## Coche remolque — lado derecho

- **Panel 24** (control de freno + C3W, remolque): llave aislamiento "ON/OFF" distribuidor C3W (24-D), llave aislamiento panel de control de freno (24-K). ⚠️ **Tampoco se toca**, igual que en los coches motores.
- **Panel de freno de bogie (panel 27)**: idéntico a los coches motores — llaves aislamiento freno de servicio (27-A), llave aislamiento TDP (27-I; necesaria para condenar el freno de estacionamiento — recordar tirar de trinquetes y, al compartir cilindro, anular también el freno de servicio, dejando el coche sin freno de servicio), electroválvula freno de estacionamiento (27-L), electroválvula freno de urgencia (27-G).
- Panel de control de compresor y panel de auxiliares: llave aislamiento general de estribos (B9), llave aislamiento suspensión bogie I/II (F-6), **llave de anulación del presostato A-12** (necesaria para la regulación del compresor).

Recordar que el **compresor principal** está bajo el bastidor del coche remolque.

## Averías neumáticas

Las averías del equipo neumático (descenso de presión en TDP, pérdida de aire en las torres de secado, freno de estacionamiento que no libera...) están en la página de [Averías](#/vehiculos/serie-447/averias).
