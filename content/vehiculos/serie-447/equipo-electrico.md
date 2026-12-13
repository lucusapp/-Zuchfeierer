---
title: "Equipo eléctrico"
summary: "Servicios auxiliares, convertidores estáticos, EMERCON y batería."
order: 2
tags: []
---

## Servicios auxiliares

La alimentación de 380 Vca/50 Hz se hace mediante **dos convertidores estáticos idénticos**, de funcionamiento independiente, alimentados a 2.400 Vcc desde el circuito intermedio del convertidor principal.

El control del convertidor estático protege frente a cortocircuito, sobrecorriente, sobrecargas, y averías del filtro de entrada, chopper o inversor. Ante cortocircuito en la salida, el equipo hace automáticamente hasta **tres intentos** de reenganche/arranque antes de desconectar el convertidor si la avería persiste.

Los convertidores estáticos alimentan:
- Motor Compresor Principal.
- Motor Reactancias.
- Equipo Ventilador de Aire Acondicionado.
- Cargador de Batería.
- Alumbrado General.

Si falla un convertidor estático, el otro asume automáticamente las cargas, pero con algunas anuladas (aire acondicionado al 50%). Así se asegura tanto el cargador de batería como el compresor principal, que en condiciones normales van cada uno con su propio convertidor:

- **Cargador de Batería** → convertidor del coche motor **par**.
- **Compresor Principal** → convertidor del coche motor **impar**.

## EMERCON

Equipo que, de forma automática, hace que el convertidor auxiliar que queda en servicio asuma las cargas del convertidor en avería. Siempre que falle un convertidor, hay que asegurarse de que entra el EMERCON y que toda la UT queda alimentada.

Si no entra de forma automática, hay que provocar su entrada (por ejemplo, seccionando el convertidor nosotros mismos). **Si el EMERCON no entra, no se puede circular.**

## Batería

- Supervisor de batería (con el relé de mínima): evita que la batería se descargue, desconectándola; deja una reserva de energía para la puesta en marcha posterior mediante el **relé de mínima**.
- El relé de mínima se usa si al intentar poner la UT en marcha no hay batería suficiente. Una vez usado, hay que reponerlo a su posición para poder reutilizarlo.
- Relé de mínima en **manual**: se ilumina el piloto superior del pupitre de batería descargada. Si al desenclavar el pupitre se enciende esa lámpara, es porque se memorizó una actuación anterior del relé de mínima.
- Si no hay aire para la puesta en marcha y tuviera que entrar el compresor auxiliar, pero la tensión de batería es superior a 45V, el relé de mínima queda anulado.
- **Batería y contactor de batería**: necesitan **72V** para arrancar la UT y gestionar las cargas hasta establecer el circuito de potencia (pantógrafo–disyuntor–convertidores). Tensión mínima para poner en marcha: **45V**. Entre 72V y 45V, conectar en Manual el relé de mínima para quitar cargas a la batería.
- Amperímetro de batería: 55V mínima, 90V máxima.
- Térmico general de la batería: no se actúa sobre él, siempre conectado.

Las averías de este equipo (batería, disyuntor, pantógrafo) están en la página de **Averías**.
