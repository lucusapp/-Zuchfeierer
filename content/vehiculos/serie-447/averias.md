---
title: "Averías"
summary: "Averías eléctricas y neumáticas de la 447: qué pasa y cómo actuar."
order: 0
tags: ["avería", "consulta rápida"]
meta: {}
---

> No tiene valor reglamentario; el procedimiento completo está en el manual vigente.

## Eléctricas

### No conecta la batería, o no tiene tensión suficiente (menos de 70 Vcc)

Comprobar magnetotérmicos del armario BT del CR:
- **2Q8**: interruptor principal de batería.
- **2Q37**: mando contactor de batería.
- **2Q38**: alimentación relé de mínima.
- **2Q11**: magnetotérmico de carga de batería.

Poner el selector del supervisor de batería en manual. Recordar devolverlo a **AUTO** una vez la unidad esté en marcha y con tensión adecuada (72 Vcc).

### No cierra el disyuntor

**Caso 1 — acabamos de hacer un cambio de cabina:**
- Lámpara de pupitre "disyuntor abierto".
- Posible fallo al hacer el cambio de cabina.
- Comprobar que al tomar el pupitre se enciende el SCI y enumera la composición.
- Si el SCI no enumera la composición, puede que no se haya sacado bien la maneta de la otra cabina, o el inversor.

**Caso 2 — el disyuntor no se abre y tampoco cierra:**
- Interruptor/térmico fuera de posición, o avería en el convertidor del freno eléctrico.
- Revisar la avería en el SCI.
- Verificar: interruptor de apertura del disyuntor; tracción/freno en neutro; batería por encima de 60V; magnetotérmicos de control **1Q90** (armario BT CM) y mando del disyuntor **2Q80** (armario BT CR).
- Si no se soluciona: anular freno eléctrico; seccionar convertidor (apagar la UT, seccionar el convertidor del coche motor con el problema desde su armario BT — quitar la velocidad prefijada para poder tener tracción). Si sigue sin resolverse, normalizar freno eléctrico y convertidor, y probar desde el otro coche motor.

### Falta convertidor (ventilador del convertidor auxiliar averiado)

**Cómo se detecta en cabina:**
- Lámpara de aviso "Falta Convertidor" encendida (o "Falta Convertidor Propio" si es el del coche desde el que conduces).
- El amperímetro del coche motor averiado no indica intensidad (aguja a cero).
- El SCI avisa de avería en el convertidor auxiliar (ACU) o en su ventilación.
- La tracción se mantiene normal en ambos coches motores (el dinamómetro marca en ambos), pero se oyen cortes y reintentos de rearme automático del convertidor cada pocos segundos.

**Qué hacer:**
- Ir al armario BT del coche motor afectado y comprobar/rearmar los integrales de los ventiladores **1Q93** y **1Q94**, el del ventilador del cofre principal **1Q95**, y el de control **1Q10**.
- Si no rearma, o vuelve a saltar: seccionar el convertidor auxiliar averiado para evitar los rearmes automáticos continuos. Se hace con el **conmutador CCOS** del armario BT de ese coche motor — hay que **apagar la unidad** primero para poder accionarlo. El convertidor del otro coche motor asume la carga de toda la unidad — aire acondicionado y alumbrado quedan reducidos al 50%.

💡 *(a contrastar)* **CCOS**: parece ser "selector del seccionador de convertidor" (así aparece listado entre los equipos del armario de BT en [Características generales](#/vehiculos/serie-447/caracteristicas-generales)), pendiente de confirmar en el tren.

### No sube el pantógrafo

**Causas:** pantógrafo seccionado eléctricamente; magnetotérmico de protección actuado; falta de aire en depósitos principales y de reserva, sin que arranque el compresor auxiliar.

**Acciones:** verificar la llave de anulación neumática **H-9** de ese pantógrafo; verificar que la cuchilla seccionadora de pantógrafos está conectada; verificar el magnetotérmico de control general **1Q90** (armario BT CM); si la presión del depósito de reserva es inferior a 5 bar y el compresor auxiliar no arranca solo, verificar el magnetotérmico **2Q12** (armario BT CR); si sigue sin arrancar, accionar el interruptor manual del compresor auxiliar.

## Neumáticas

### Descenso de la presión en TDP (terminal de cabina "COMP AIRE")

- El compresor principal no produce aire.
- Verificar magnetotérmicos: **2Q14** (mando compresor principal, armario BT CR), **2Q26** (mando A.A. y compresor principal, armario BT CR).
- Verificar que no está disparado el integral del compresor **2Q13**. Para rearmarlo: posición "reset" y a continuación "automático" (armario BT CR).
- Si el SCI indica **CONVERTI nº** (coche impar) y no **EMER CON**, seccionar el coche indicado.
- En último extremo, probar para la puesta en marcha a desconectar el magnetotérmico **IA5** de alimentación del equipo de aire acondicionado.

### Pérdida de aire en las torres de secado

- Pérdida de presión de aire que no cesa cuando para el compresor.
- Posible avería en las torres de secado.
- Desconectar el magnetotérmico de auxiliares de freno **2Q24** (armario BT del CR).

⚠️ Al desconectar el magnetotérmico de auxiliares de freno **2Q24** se pierde también la señalización del freno de estacionamiento.

### No libera el freno de estacionamiento de un coche

- Avería eléctrica en la electroválvula **27L**.
- Disparo de algún magnetotérmico.
- Verificar el magnetotérmico **1Q21** (armario BT CR).
- Si no hay señalización de coche remolque, verificar el magnetotérmico **2Q24** (armario BT CM) *(a contrastar: aquí el manual lo sitúa en el armario BT del coche motor, pero el mismo código 2Q24 aparece como "auxiliares de freno" en el armario BT del coche remolque en "pérdida de aire en torres de secado" — pendiente de confirmar en campo si es un error del documento o dos elementos distintos con el mismo código)*.
- Verificar en el panel de freno de bogie (panel 27) que la llave **27-I** está abierta y que la EV **27-L** está excitada. Si no lo está, excitarla manualmente.
