---
title: "Remolques y restricciones"
summary: "Empujada, remolcado por otra 447, remolcado por UT con Scharfenberg compatible, y tablas de restricciones."
order: 7
tags: []
---

Criterio general: priorizar el remolque **sin batería**. Quitar las electroválvulas **27G** y **27L** de los tres coches, calzar la **26L** de las dos cabinas. Dar el by-pass de puertas y de urgencia en la unidad que tira, para evitar problemas, y quitar el térmico de batería de la unidad remolcada.

## Empujada por otra 447

(Siempre que no haya pérdida de aire ni por TDP ni por TFA — la unidad inútil no puede continuar por sus propios medios: disyuntor, convertidores...)

Acoplar **mecánica y neumáticamente**. La unidad útil empuja a la inútil (con batería) en el sentido de la marcha.

**Actuaciones en UT útil:**
- Anular ASFA.
- Excitar manualmente la EV **26L** del coche motor con cabina habilitada.
- Situar el inversor en posición AD.
- El control de freno lo lleva el maquinista de **cabeza**; la tracción y el freno eléctrico, el maquinista de **cola**.

**Actuaciones en UT inútil:**
- Interruptor relé de mínima en manual.
- Accionar interruptor de control.
- Establecer freno de auxilio.
- Situar inversor en posición AD.
- Si es necesario, usar by-pass de lazo.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

## Remolcado por otra unidad 447

Acoplar **mecánica, neumática y eléctricamente**. La unidad inútil (con batería) va por delante en el sentido de la marcha.

Entre dos 447, el acoplamiento eléctrico por la botonera da **tensión de control** entre ambas composiciones (ver [Acople y desacople](#/vehiculos/serie-447/acople-desacople)) — por eso en los casos de abajo no hace falta calzar electroválvulas a mano: la orden se transmite sola por la botonera.

### Si no hay derivación en el circuito de alta

Aplica cuando no existe derivación en alta tensión y el motivo del remolque obedece únicamente a falta de tracción, inutilización de los convertidores, o cualquier avería que impida continuar la marcha por sus propios medios.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

### Si existe derivación en los circuitos de alta

**Actuaciones:**
- Antes de acoplar, cerrar la llave **H-9** de pantógrafos en la UT inútil.
- Si hay algún convertidor seccionado, anular la velocidad prefijada.
- Acoplar mecánica, neumática y eléctricamente.
- Si hay que seccionar ambos convertidores: anular velocidad prefijada y establecer freno de auxilio.

⚠️ Como consecuencia del seccionamiento de ambos convertidores, permanecerán encendidas las luces blanca y roja en el velocímetro, y la potencia de tracción corresponderá al punto 1º.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

### Remolcado sin batería

Acoplar mecánica, neumática y eléctricamente.

**Actuaciones en UT útil:**
- Si es necesario, accionar by-pass del hilo de lazo.
- Accionar by-pass de puertas.
- Anular velocidad prefijada.

**Actuaciones en UT inútil:**
- Desconectar magnetotérmico de batería **2Q8**.

⚠️ Si se producen disparos de magnetotérmicos de forma anómala, remolcar como UT con Scharfenberg compatible.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

## Remolcado por otra UT (con Scharfenberg compatible)

Para una unidad que no es otra 447 (por ejemplo, una **Civia**): el enganche mecánico es compatible, pero los pines de la botonera no lo son, así que no hay tensión de control — hay que **anular las botoneras** y calzar las electroválvulas a mano.

### Con batería

Acoplar mecánica y neumáticamente.

**Actuaciones en UT inútil:**
- Situar interruptor del relé de mínima en manual.
- Anular HM y ASFA.
- Conectar interruptor de control en cabina habilitada.
- Situar inversor en posición AD.
- Excitar manualmente EV **26L** del coche motor con cabina habilitada.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

### Sin batería

Acoplar mecánica y neumáticamente.

**Actuaciones en UT inútil** — excitar electroválvulas:
- Coches motores: EV **26L** (aislamiento panel TFA), EV **27G** (urgencia), EV **27L** (estacionamiento).
- Coche remolque: EV **27G** (urgencia), EV **27L** (estacionamiento).

💡 Este tipo de remolque está además recomendado en todos los casos en que la duración pueda ser **superior a 20 minutos**.

Normalizar las electroválvulas antes de desacoplar.

⚠️ Realizar prueba de freno antes de iniciar la marcha.

## Restricciones

### Número de bogies con freno de servicio aislado

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **447** | 120 km/h | 110 km/h | 80 km/h | N.P | N.P |
| **447-447** | 120 km/h | 120 km/h | 110 km/h | 110 km/h | 90 km/h |

### Número de bogies con freno de estacionamiento aislado

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **447** | Permitido | Permitido | Permitido | N.P | N.P |
| **447-447** | Permitido | Permitido | Permitido | N.P | N.P |

### Masas frenadas (masa total 217 T)

| | Freno automático — CM | Freno automático — CR | Freno automático — CM | Freno automático — UT | Fr. estacionamiento — CM | Fr. estacionamiento — CR | Fr. estacionamiento — CM | Fr. estacionamiento — UT |
|---|---|---|---|---|---|---|---|---|
| Masa frenada (Tm) | 93 | 73 | 93 | 259 | 22 | 27 | 22 | 71 |
