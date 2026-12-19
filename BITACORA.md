# Bitácora del proyecto

Historial de la app de apuntes de maquinista (Vehículos / Infraestructura / Normativa),
reconstruido a partir del `git log` de este repositorio y de la transcripción de
Claude Code guardada en `~/.claude/projects/`. Todo el trabajo hasta hoy se hizo
en **una sola sesión continua** (sin cortes entre proyectos distintos), reanudada
varias veces a lo largo de días distintos — por eso hay saltos de semanas entre
algunas entradas.

Entradas de la más reciente a la más antigua. Lo que no consta explícitamente
en los mensajes o en los commits va marcado como **(deducido)**.

---

## 2026-12-19 (27) — Corrección: el escenario "multi-entorno" era de otra aplicación

**Qué se hizo:** el usuario aclaró que la preocupación por "dos
sesiones abiertas" (Codespace + sesión de Claude Code en la nube) que
dio origen a la entrada (26) era en realidad sobre **otra aplicación**,
no sobre Maquinista App — confirmó explícitamente que este proyecto
solo se trabaja desde este Codespace. Se simplificó la sección "Estado
de git al empezar sesión" de
[CLAUDE.md](CLAUDE.md): se quitó la mención a "sesión en la nube" y el
motivo de fondo (dos copias del repo sin visibilidad entre sí), y se
dejó como lo que de verdad aporta valor aquí — comprobar al empezar si
quedó algo sin commitear/pushear de una sesión anterior en este mismo
Codespace, o si `origin/main` tiene cambios que esta copia no tiene
(p. ej. una edición hecha directamente en GitHub). El comando de
comprobación (`git status` + `git fetch` + los dos `git log` de
comparación) no cambia, solo el porqué y el ámbito.

**Qué se decidió y por qué:** no dejar una regla en CLAUDE.md basada en
una premisa falsa sobre cómo se usa este proyecto — aunque el comando
en sí era inofensivo y seguiría funcionando igual, la explicación
habría confundido a cualquiera que leyera CLAUDE.md más adelante
pensando que este repo sí se trabaja desde dos sitios a la vez.

---

## 2026-12-19 (26) — Regla en CLAUDE.md: comprobar git al empezar sesión (multi-entorno)

**Qué se hizo:** el usuario preguntó cómo saber si un cambio quedó
commiteado/pusheado, a raíz de trabajar el proyecto desde más de un
sitio (este Codespace de GitHub y una sesión de Claude Code en la
nube) — cada entorno tiene su propia copia del repositorio, sin
visibilidad entre sí hasta que hay un push de por medio. Se añadió una
nueva sección a [CLAUDE.md](CLAUDE.md), "Estado de git al empezar
sesión", con el mismo patrón que la bandeja de notas: al principio de
cualquier sesión nueva (Codespace o nube), comprobar `git status` +
`git fetch` + comparar `HEAD` contra `origin/main` en ambos sentidos, y
avisar al usuario si hay algo sin commitear/pushear de una sesión
anterior, o si `origin/main` tiene cambios de otro sitio que esta
copia no tiene (en cuyo caso, hacer `git pull`).

**Qué se decidió y por qué:** poner la regla en CLAUDE.md en vez de
una herramienta aparte, porque al estar en el propio repositorio
cualquier sesión de Claude Code que lo abra (sea Codespace o nube) la
lee automáticamente — una sola regla cubre ambos entornos sin tener
que duplicar nada. Importante: esto resuelve "¿tengo algo pendiente en
el sitio donde estoy ahora?", pero no permite mirar dentro de otra
sesión activa en otro entorno mientras ambas están abiertas a la vez —
eso sigue sin ser visible hasta que esa otra sesión hace push.

**Pendiente:** la primera vez que se abra la sesión de la nube después
de este cambio, hace falta un `git pull` manual (o simplemente pedirle
que lo haga) para que esa copia reciba este CLAUDE.md actualizado y,
con él, el contenido nuevo de esta sesión (averías, cabina-armarios,
equipo eléctrico). A partir de ahí, la regla ya se autoaplica sola en
cada sesión siguiente.

---

## 2026-12-19 (25) — Explicar protección y reenganche del convertidor estático en "Equipo eléctrico"

**Qué se hizo:** el usuario trajo una explicación detallada de cómo se
protege el convertidor estático y por qué hace hasta tres reenganches
automáticos antes de bloquearse, pidiendo explícitamente que **no**
fuera en `averias.md` ("averías tiene que ser un apartado para
solucionar el problema"), sino en Equipo eléctrico. Se amplió "##
Servicios auxiliares" en
[equipo-electrico.md](content/vehiculos/serie-447/equipo-electrico.md)
con: qué transforma el convertidor (3.000 Vcc de catenaria → 380 Vca +
72 Vcc), qué protege (hacia los consumos vs. sus propias etapas:
filtro de entrada, chopper, inversor), y la lógica de los 3 intentos
de reenganche antes de bloquearse definitivamente — con enlace final a
Averías → Falta convertidor para la parte de actuación.

**Qué se decidió y por qué:** reforzar la separación de
responsabilidades entre páginas que ya pedía el usuario — Equipo
eléctrico para entender el porqué, Averías solo para el qué hacer — en
vez de duplicar la explicación larga dentro de la avería.

---

## 2026-12-19 (24) — Detallar el procedimiento de seccionamiento en "Falta convertidor"

**Qué se hizo:** el usuario amplió el paso de seccionamiento con un
procedimiento numerado de 3 pasos. El paso 1 tal como lo dictó
("interruptor de palanca Convertidor Estático en cabina, sin apagar la
unidad") contradecía lo que ya figuraba en la chuleta original
(`cabina-armarios.md`: "hay que apagar la unidad para seccionar el
convertidor"). El usuario resolvió la contradicción: **la chuleta
(el PDF) manda** — se mantiene "apagar la unidad" como paso 1, y se
conservan los pasos 2 y 3 del procedimiento dictado (magnetotérmico
**1Q10** + seccionador de aislamiento del ACU/**CCOS** en el armario
BT → encender de nuevo y comprobar el 50%). Resultado final en
[averias.md](content/vehiculos/serie-447/averias.md).

**Qué se decidió y por qué:** ante una contradicción entre una fuente
ya transcrita de la chuleta y una nota dictada después, prevalece la
chuleta — es la referencia del usuario para el examen/manual, mientras
que la nota dictada pudo mezclar terminología de otra fuente. Se
mantiene la hipótesis *(a contrastar)* de que el nombre completo de
CCOS es "selector del seccionador de convertidor", pendiente de
confirmar en el tren.

---

## 2026-12-19 (23) — Ampliar "Falta convertidor": distinguir Auxiliar (ACU) de Tracción (TCU)

**Qué se hizo:** el usuario amplió la nota original de "Falta
convertidor" con un bloque nuevo que no estaba recogido: cómo
distinguir, por los síntomas, si la avería es del convertidor Auxiliar
(ACU — tracción normal en ambos coches, pero cae el amperímetro y
parte de alumbrado/clima) o del convertidor de Tracción (TCU —
dinamómetro a cero en el coche averiado, 50% menos de tracción/freno
eléctrico, pero los auxiliares siguen con normalidad). Se incorporó en
[averias.md](content/vehiculos/serie-447/averias.md), y se quitó
"(ventilador del convertidor auxiliar averiado)" del título de la
avería (ya no es solo ese caso) dejando claro en el propio texto que
el procedimiento de rearme de integrales es específico del fallo de
ventiladores del Auxiliar.

**Qué se decidió y por qué:** no inventar qué hacer ante un fallo del
convertidor de Tracción (TCU) — el usuario no lo ha dictado y no
constaba antes en ningún sitio del proyecto; queda sin procedimiento
de actuación hasta que llegue esa información.

---

## 2026-12-19 (22) — Nueva avería: "Se descarga la batería" (maneta de enclavamiento)

**Qué se hizo:** se procesó la nota pendiente del 16/12 sobre la
maneta de enclavamiento de las pestañas del pupitre: al desenclavar
desactiva la conexión de la batería, y si no queda bien colocada la
batería se va descargando (supervisor de batería salta al bajar de 72
a 65 Vcc). Se añadió como avería nueva en
[averias.md](content/vehiculos/serie-447/averias.md), justo después de
"No conecta la batería" (tema relacionado: mismo armario del
supervisor de batería), con el procedimiento de modo manual/automático
que dictó el usuario. Se añadió también una referencia a la maneta en
[cabina-armarios.md](content/vehiculos/serie-447/cabina-armarios.md)
("Otros mandos del panel frontal"), con enlace cruzado a la avería.

**Qué se decidió y por qué:** marcar *(a contrastar)* el mecanismo
exacto de la causa (la redacción original de la nota no deja del todo
claro en qué momento queda mal colocada la maneta) — se mantiene el
procedimiento de actuación tal cual lo dictó el usuario, que sí es
claro, y se deja pendiente solo la explicación de la causa.

**Nota:** el usuario pegó además el texto completo de la avería "Falta
convertidor" pidiendo añadirlo a Averías — se comprobó que ya estaba
incorporado desde la sesión anterior (entradas 19–21), no hizo falta
ningún cambio ahí.

---

## 2026-12-15 (21) — Nota de CCOS en la avería + reordenar "Convertidores y EMERCON"

**Qué se hizo:** el usuario preguntó por el commutador CCOS y por la
relación entre convertidor principal y auxiliar, y Claude confirmó que
ya estaba documentada en
[caracteristicas-generales.md](content/vehiculos/serie-447/caracteristicas-generales.md)
("## Convertidores y EMERCON"). Dos cambios a partir de ahí:
- Se añadió en [averias.md](content/vehiculos/serie-447/averias.md),
  dentro de "Falta convertidor", una nota *(a contrastar)* con la
  hipótesis del nombre completo de CCOS ("selector del seccionador de
  convertidor"), tal como figura listado entre los equipos del armario
  de BT, con enlace a la sección de origen.
- Se reordenó "Convertidores y EMERCON" en
  caracteristicas-generales.md: antes mezclaba en una lista plana
  puntos sobre el Principal, el Auxiliar y las averías sin aclarar
  primero a cuál se refería cada uno; ahora abre explicando los dos
  convertidores y su dependencia, agrupa qué alimenta cada uno, y deja
  las consecuencias de avería y la comprobación en el SCI al final. No
  se añadió ningún dato nuevo, solo reorganización para que se entienda
  a la primera lectura.

**Qué se decidió y por qué:** no inventar la expansión exacta de CCOS
ni más relación entre convertidores de la que ya constaba — todo lo
nuevo queda marcado *(a contrastar)* o es pura reordenación de lo
existente, pendiente de confirmación del usuario en el tren.

**Pendiente:** confirmar en campo el nombre completo de CCOS.

---

## 2026-12-15 (20) — Precisar cómo se secciona el convertidor en "Falta convertidor"

**Qué se hizo:** el usuario notó que la avería "Falta convertidor"
decía "seccionar el convertidor auxiliar averiado" sin explicar cómo.
Ya estaba documentado en otro sitio (`cabina-armarios.md`: el
**conmutador CCOS** del armario BT de ese coche motor, que solo se
puede accionar con la unidad apagada) — se añadió esa referencia
directamente en el paso de
[averias.md](content/vehiculos/serie-447/averias.md), para no obligar
a saltar a otra página en plena avería.

**Qué se decidió y por qué:** completar el dato en vez de solo
enlazar a cabina-armarios.md — en una avería interesa tener el paso
completo sin tener que navegar a otra página mientras se actúa.

---

## 2026-12-15 (19) — Nueva avería: "Falta convertidor" (ventilador averiado)

**Qué se hizo:** nota nueva con la descripción detallada (síntomas +
qué hacer) de la avería por fallo del ventilador del convertidor
auxiliar — ampliaba mucho la única línea que ya había sobre esto en
`cabina-armarios.md` (solo mencionaba el magnetotérmico, sin síntomas
ni procedimiento). Por su estructura (síntomas en cabina + acción),
se creó como avería nueva en
[averias.md](content/vehiculos/serie-447/averias.md) → categoría
Eléctricas, en vez de ampliar la lista de `cabina-armarios.md`, seguido
del mismo patrón que el resto de averías de la página (detección +
qué hacer). Se dejó un enlace desde `cabina-armarios.md` hacia esta
avería, igual que ya se hace en otras páginas. Verificado con
Playwright: aparece en la rejilla de Eléctricas (ahora 4) y se
despliega bien.

**Qué se decidió y por qué:** el contenido de "síntomas + acción" es
exactamente el patrón de una avería, no de una descripción de
situación de aparatos — así se mantiene la averías.md como el único
sitio de consulta rápida en caso de fallo, en vez de dispersar el
procedimiento en la página de cabina.

---

## 2026-12-15 (18) — Limitar la altura de las imágenes de contenido

**Qué se hizo:** la foto del armario BT (vertical, 1600×2843) se veía
desproporcionadamente grande en la página — ocupaba casi toda la
pantalla antes de llegar al texto. Causa: `ContentImage` en
[DocPage.tsx](src/pages/DocPage.tsx) solo limitaba el ancho
(`max-w-full`), sin tope de alto, así que una foto vertical de móvil
se renderizaba a su alto completo. Se añadió `max-h-[420px] mx-auto
block` — las fotos muy altas (como la del armario) ahora se ven con
un tamaño razonable y centradas; los diagramas apaisados (como el del
pupitre) no cambian, porque ya estaban por debajo de ese límite.
Verificado con Playwright en ambos casos.

**Qué se decidió y por qué:** cambio global en el componente, no solo
para esta imagen — cualquier foto vertical que se suba en el futuro
(desde el móvil, vía notas o subida directa) tendrá el mismo problema
si no se limita aquí.

---

## 2026-12-15 (17) — Foto del armario BT del coche motor

**Qué se hizo:** nota nueva con solo una foto y el texto "identifica
qué es esto y colócalo donde crees que debe figurar". La foto (un
armario con filas de magnetotérmicos y relés/contactores, más un
interruptor rotativo "INTERRUPTOR CIRCUITOS DE CONTROL") se intentó
leer con zoom (recorte con `sharp`), pero las etiquetas impresas en
verde seguían ilegibles a esa resolución — no se pudo confirmar solo
con la imagen si era el armario del coche motor o del remolque, así
que se le preguntó al usuario en vez de adivinar. Confirmó: coche
motor. Se añadió la foto en
[cabina-armarios.md](content/vehiculos/serie-447/cabina-armarios.md),
al principio de "Armarios eléctricos — coche motor" (guardada en
`public/content-images/vehiculos/serie-447/armario-bt-coche-motor.webp`,
ya venía en WebP desde el navegador). Verificado con Playwright: carga
bien dentro del acordeón, sin errores de consola.

**Qué se decidió y por qué:** no forzar una identificación de los
componentes individuales (magnetotérmicos concretos) porque la foto no
tiene resolución suficiente para leerlos con fiabilidad — se dejó como
foto general del armario, no como diagrama anotado.

---

## 2026-12-15 (16) — Procesadas 5 notas más: acordeón en cabina-armarios, Scharfenberg/26L, Cunit

**Qué se hizo:** siguiendo la regla nueva de revisar la bandeja al
empezar sesión, se incorporaron las 5 notas pendientes restantes:

- **Cabina, armarios y situación de aparatos** ahora usa
  `meta.layout: "secciones"`, con cada "###" (panel de climatización,
  caja de lámparas, llave de caja de interruptores, SCI, etc.)
  promovido a epígrafe propio — pasa de un único bloque "Cabina de
  conducción" a 11 acordeones independientes.
- **Tensión prefijada** (en la llave de caja de interruptores) se
  reescribió con una redacción más clara, a petición expresa del
  usuario ("no lo tengo claro") — se mantiene el mismo contenido pero
  explicado como "regulador de velocidad automático" en vez de la
  frase original más telegráfica; se dejó marcado *(a contrastar)* el
  motivo exacto de por qué la primera muesca no da tracción, porque la
  chuleta no lo explica.
- **Scharfenberg y remolques**: se explicó en
  [acople-desacople.md](content/vehiculos/serie-447/acople-desacople.md)
  que el enganche da tensión de control por la botonera entre dos 447
  (de ahí que remolcar sin batería entre dos 447 no requiera calzar
  electroválvulas a mano), con el caso contrario (p. ej. una Civia,
  pines no compatibles → hay que anular botoneras) en
  [remolques.md](content/vehiculos/serie-447/remolques.md), enlazando
  ambas páginas entre sí. También se precisó en
  [paneles-neumaticos.md](content/vehiculos/serie-447/paneles-neumaticos.md)
  que la 26L se calza accionando su ruedecilla superior (dato del
  formador, más preciso que el "apretar el tornillo" que ya había).
- **Infraestructura (Línea de Tarragona)**: nueva sección "Cunit" en
  [senalizacion.md](content/infraestructura/linea-tarragona/senalizacion.md),
  entre Vilanova i la Geltrú y Sant Vicenç de Calders — ninguna salida
  de Cunit tiene baliza previa, con el procedimiento de las dos
  señales de salida y la desviada de lado izquierdo. Se añadió también
  un aviso de "esperar la OT" en la sección ya existente de Vilanova.

Verificado con Playwright en las 4 páginas tocadas: sin errores de
consola, acordeón de cabina-armarios con 11 filas, enlaces cruzados
Acople↔Remolques funcionando, Cunit bien ubicado.

**Qué se decidió y por qué:** redactar cada nota con frases completas
y ordenadas en vez de pegar el dictado literal — es justo lo que pidió
el usuario; a partir de ahora se aplica esto por defecto al procesar
cualquier nota de la bandeja.

**Pendiente:** el usuario debe marcar como procesadas (o borrar) estas
5 notas desde `/notas` — Claude no escribe en esa tabla. Sigue abierta
la nota del Panel 27 (pendiente de confirmación en el tren).

---

## 2026-12-15 (15) — Editar notas ya guardadas (texto y foto)

**Qué se hizo:** el usuario avisó de que, una vez creada una nota,
quedaba fija — si querías añadir algo no se podía, y pidió también que
al incorporar sus notas al contenido cuide la redacción (las escribe
"a su manera", en bruto, sin pulir la estructura de las frases).

Se añadió `editNote(id, body, image?)` a [notes.ts](src/lib/notes.ts)
(reutiliza la subida/conversión a WebP ya existente, ahora extraída a
`uploadNoteImage()` para no duplicarla con `addNote`). En
[Notes.tsx](src/pages/Notes.tsx) se extrajo el render de cada nota a un
componente `NoteItem` con un botón **"Editar"** que abre un modo edición
in-line (textarea + opción de cambiar/añadir foto + Guardar/Cancelar),
disponible tanto en pendientes como en procesadas. Verificado con
Playwright: el botón abre el login si no hay sesión, igual que el resto
de acciones.

**Qué se decidió y por qué:** reemplazar texto+foto en la misma fila en
vez de versionado/historial — es una bandeja de notas de trabajo, no
hace falta guardar el texto anterior.

---

## 2026-12-13 (14) — Identificación completa de los 5 recuadros del Panel 27

**Qué se hizo:** el usuario pidió acortar la explicación del "24L"
(solo decir que figura por error la leyenda 24L cuando en realidad es
la 27-G) e identificar también qué es cada uno de los otros 4
recuadros de colores de la foto, no solo el rojo.

Por tipo y posición se completó la identificación en
[paneles-neumaticos.md](content/vehiculos/serie-447/paneles-neumaticos.md):
verde = 27-L (confirmado, se lee en la foto), azul = llave aislamiento
TDP (27-I), amarillo izquierda/derecha = llave aislamiento freno bogie
I / II (ambas del código 27-A, que cubre los dos bogies). Verde y rojo
quedan como antes; azul y los dos amarillos son nuevas hipótesis,
marcadas *(a contrastar)* igual que el rojo, porque no tienen etiqueta
legible en la foto — se dedujeron encajando los 4 códigos del Panel 27
con los 5 huecos visibles (el quinto es el 24L mal puesto).

**Qué se decidió y por qué:** lista corta con un color por línea en
vez de un párrafo narrativo — es lo que se pidió, y además es más
rápido de leer "para ir directo" al identificar un componente concreto
en el tren, que es justo el objetivo del acordeón que ya tiene esta
página.

---

## 2026-12-13 (13) — Primera nota real procesada: Panel 27 con una carcasa "24L" sospechosa

**Qué se hizo:** siguiendo la nueva regla de CLAUDE.md, se revisó la
bandeja de notas al empezar la sesión y había una pendiente: una foto
del Panel 27 (freno de bogie) con 5 componentes marcados con recuadros
de colores, y el texto "Sabrías identificar cada recuadro. En uno
aparece en la carcasa 24L que está mal, pon una aclaración de a cuál
corresponde."

Comparando la foto con los códigos ya transcritos del Panel 27 (27-A,
27-I, 27-L, 27-G) y del Panel 24 (24-D, 24-K, 24-L), se le propuso al
usuario una primera hipótesis (que la carcasa "24L" fuera en realidad
un componente del Panel 24 físicamente pegado al 27) — el usuario la
descartó: cree que es un error de fábrica, una carcasa del Panel 24
puesta por error en un hueco del Panel 27, y pidió que dedujera cuál
de los códigos del 27 es el real.

Por tipo y posición (electroválvula gemela idéntica a la ya etiquetada
correctamente 27-L, freno de estacionamiento), la hipótesis más
razonable es que sea la **electroválvula de freno de urgencia (27-G)**.
Se añadió la foto y esta aclaración a
[paneles-neumaticos.md](content/vehiculos/serie-447/paneles-neumaticos.md),
marcada explícitamente *(a contrastar)* — el usuario va a verificarlo
él mismo en el tren. Imagen guardada en
`public/content-images/vehiculos/serie-447/panel-27-freno-bogie.webp`
(ya venía en WebP desde el navegador, 37KB, no hizo falta
`optimize-images.mjs`). Verificado con Playwright: se ve bien dentro
del acordeón de la página.

**Qué se decidió y por qué:** igual que con el 2Q24 de averías, se
escribe la hipótesis razonada pero marcada como pendiente de confirmar
en vez de darla por buena — aquí sí hay un razonamiento fuerte (mismo
tipo de componente, mismo hueco de códigos sin cubrir), pero sigue
siendo una deducción, no un hecho confirmado en campo.

**Pendiente:** el usuario tiene que confirmar en el tren si el
componente es realmente 27-G, y luego marcar la nota como procesada
(o borrarla) desde `/notas` — Claude no escribe en esa tabla.

---

## 2026-12-13 (12) — Bandeja de notas: revisión automática al empezar sesión

**Qué se hizo:** para que el usuario no tenga que acordarse de pedirlo
cada vez, se añadió una sección a CLAUDE.md: al empezar cualquier
sesión nueva, antes de atender lo que pida el usuario, comprobar si
hay notas pendientes en `dictation_notes` (consulta con la anon key,
filtrando `processed=eq.false`) y avisar de su contenido.

**Qué se decidió y por qué:** instrucción permanente en CLAUDE.md (no
solo esta sesión) porque el problema de fondo — Claude Code no corre
en segundo plano, solo existe mientras hay sesión abierta — no cambia
de una sesión a otra; conviene que la comprobación sea automática y no
dependa de que el usuario se acuerde.

---

## 2026-12-13 (11) — Notas: permitir elegir foto de la galería, no solo hacerla

**Qué se hizo:** el botón "Añadir foto" de `/notas` llevaba
`capture="environment"`, que en muchos navegadores móviles (sobre todo
iOS Safari) abre la cámara directamente y no deja elegir de la
galería. Se quitó ese atributo en [Notes.tsx](src/pages/Notes.tsx) —
con solo `accept="image/*"` el selector de archivos del sistema ofrece
tanto hacer una foto como elegir una ya existente.

**Qué se decidió y por qué:** quitar el atributo en vez de añadir un
segundo botón para "galería" — es el comportamiento nativo por
defecto del selector de archivos, no hace falta duplicar UI.

---

## 2026-12-13 (10) — "Puesta a tierra" como epígrafe propio + enlace directo a Averías

**Qué se hizo:** el usuario notó que ni "puesta a tierra" ni "averías"
tenían un acceso directo en `paneles-neumaticos.md`. "Puesta a tierra"
estaba como `###` anidado dentro de "Coche remolque — lado izquierdo"
(había que abrir ese epígrafe y bajar para llegar) — se promovió a `##`
propio, así aparece como fila independiente en el acordeón. Para
"averías" (que ya es una página aparte, `averias.md`, con su propio
icono en la rejilla de la 447) se añadió un epígrafe corto "Averías
neumáticas" al final de la página, con un enlace directo
`[Averías](#/vehiculos/serie-447/averias)` — mismo patrón de
cross-link ya usado en `serie-448/equipo-electrico.md`.

Verificado con Playwright: "Puesta a tierra" aparece ya como fila
propia en la lista plegada, y el enlace de "Averías neumáticas" navega
correctamente a la página de Averías (con HashRouter, un link a otra
ruta sí funciona bien — el bug de antes era solo con anclas `#cat-x`
dentro de la misma página).

**Qué se decidió y por qué:** no duplicar el contenido de averías
dentro de paneles neumáticos — ya existe una página única para eso;
en su lugar, un enlace directo, igual que ya se hace en otras series.

---

## 2026-12-13 (9) — Acordeón genérico por epígrafes (`meta.layout: "secciones"`) + diagrama de lateralidad del CR

**Qué se hizo:** el usuario pasó el diagrama oficial de "Identificación
lado del coche remolque" (dos vistas de la UT según qué coche motor,
par o impar, quede a cada extremo) y pidió añadirlo a
`paneles-neumaticos.md` y convertir los epígrafes de esa página en un
acordeón plegable.

Se generalizó el patrón ya usado en `AveriasView`: nuevo
`parseSecciones()` + `SeccionesView()` en [DocPage.tsx](src/pages/DocPage.tsx)
que divide el cuerpo por `## epígrafe` (un solo nivel, sin categorías
ni rejilla) y pliega cada uno en un `<details>`. Se activa con
`meta.layout: "secciones"` en el frontmatter — opt-in por página, no
afecta a ninguna otra página existente. Se añadió esa marca a
`paneles-neumaticos.md` y una nueva sección "## Identificación del lado
(coche remolque)" con el diagrama, justo antes de "Coche remolque —
lado izquierdo" (la sección que ya mencionaba "el lado lo determina el
coche motor impar" sin explicarlo visualmente).

Imagen guardada en
`public/content-images/vehiculos/serie-447/identificacion-lado-coche-remolque.webp`
(178KB → 33KB). Verificado con Playwright: los 7 epígrafes de la página
aparecen plegados por defecto, y al abrir "Identificación del lado" se
ve el diagrama correctamente.

**Qué se decidió y por qué:** acordeón de un solo nivel (sin rejilla de
iconos, a diferencia de averías) porque aquí no hay categorías
anidadas, solo una lista plana de epígrafes independientes — pedir una
rejilla habría sido una capa de más sin necesidad real.

---

## 2026-12-13 (8) — Notas: fotos adjuntas + diagnóstico de la tabla que faltaba

**Qué se hizo:** el usuario reportó el error "could not find table
publicdictation_notes" en `/notas`. Comprobado por API REST con la anon
key: la tabla `dictation_notes` realmente no existe en el proyecto de
Supabase — está escrita en `supabase/schema.sql` desde la sesión en que
se creó la bandeja de notas, pero nunca se ejecutó ese SQL en el SQL
Editor del proyecto (solo se puede hacer desde ahí o con la service_role
key, nunca con la anon key que usa Claude). No es un bug de código.

Aprovechando el aviso, se añadió soporte de fotos a las notas: columna
`image_url` en `dictation_notes`, y en `addNote()` ([notes.ts](src/lib/notes.ts))
la foto se redimensiona a WebP en el propio navegador reutilizando
`toWebp()` (el mismo conversor que ya usa "Añadir imagen" al editar una
página) y se sube al bucket `content-images` ya existente, bajo el
prefijo `notas/` — sin bucket ni políticas RLS nuevas. En
[Notes.tsx](src/pages/Notes.tsx) se añadió un botón "📷 Añadir foto"
(con `capture="environment"` para abrir la cámara trasera en móvil),
previsualización antes de guardar, y miniatura clicable en las notas ya
guardadas (pendientes y procesadas).

**Qué se decidió y por qué:** una foto por nota (no varias), porque el
texto de la nota hace de pie de foto / instrucción de dónde ubicarla —
si se necesitan varias fotos para un mismo punto, se crean varias notas.
Verificado con Playwright (sin sesión): la bandeja carga sin errores de
la app (el único 404 en consola es la tabla que aún no existe), el
input de foto aparece deshabilitado hasta iniciar sesión.

**Pendiente (requiere acción del usuario, no se puede hacer con la
anon key):** pegar el contenido de `supabase/schema.sql` (sección 3,
la tabla `dictation_notes` con la columna `image_url` ya añadida) en el
SQL Editor de Supabase y ejecutarlo una vez. Hasta entonces `/notas`
seguirá dando el error de tabla no encontrada.

---

## 2026-12-13 (7) — Primera imagen real de la Serie 447: pupitre con caja de interruptores

**Qué se hizo:** el usuario empezó a pasar capturas de la chuleta 447
como archivos de imagen (no como parte del PDF). Primera imagen: el
diagrama del pupitre con la caja de interruptores numerada 1–22 y la
llave de caja de interruptores.

Al comparar la imagen con el texto ya transcrito en `cabina-armarios.md`,
los ítems 1–18 coincidieron exactamente, pero surgió una discrepancia en
21–22: el dibujo muestra la "LLAVE DE CAJA INTERRUPTORES" como un mando
aparte, sin número, separado del bloque de interruptores — no como el
ítem 22 que yo tenía transcrito. Se preguntó al usuario, que confirmó
la duda y añadió una pista nueva: cree que el 22 es la apertura de
espejos (uno por cada lado), pero sin confirmar.

Se corrigió el texto: el ítem 22 queda como "(a contrastar) posiblemente
apertura de espejos", y se añadió una nota aparte explicando que la
llave de caja de interruptores no es un número de la lista sino un mando
independiente. Se guardó la imagen en
`public/content-images/vehiculos/serie-447/pupitre-caja-interruptores.webp`
(convertida automáticamente con `scripts/optimize-images.mjs`, 157KB →
32KB) y se referenció justo antes de la lista numerada en
`cabina-armarios.md`. Verificado en vivo con Playwright: la imagen
carga sin errores de consola, justo encima del punto 1.

**Qué se decidió y por qué:** ante una imagen que contradice el texto
transcrito del PDF, se prioriza la imagen (más fiable que una
transcripción propia) pero sin inventar el texto que falta — se marca
como pendiente de confirmar en vez de adivinar "apertura de espejos"
como un hecho.

**Pendiente:** confirmar qué hace exactamente el ítem 22 (posible
apertura de espejos). El usuario va a seguir enviando capturas para el
resto de la Serie 447 — recomendadas: bogie, velocímetro/CESIS,
señalinos de freno, puesta a tierra, paneles exteriores, panel IPU.

---

## 2026-12-13 (6) — Corregido error de transcripción: "RC" no existe, es "CR" (Coche Remolque)

**Qué se hizo:** el usuario avisó de que la 447 no tiene ningún
compartimento "Remolque Cabina" (RC) — solo Coche Motor (CM) y Coche
Remolque (CR). Revisando `averias.md`, había dos sitios donde escribí
"RC" en vez de "CR" al transcribir la chuleta (error de transcripción
propio, no del documento original). Se corrigieron ambos a **CR**.

Quedaba además una duda genuina sobre el magnetotérmico **2Q24**: en
"pérdida de aire en torres de secado" está en el armario BT del CR, y
en "no libera el freno de estacionamiento" el mismo código aparece en
el armario BT **CM**. Se preguntó al usuario si esa segunda mención
también debería ser CR (dado que el contexto habla de señalización
del coche remolque) — el usuario no lo sabe con certeza, así que se
dejó el texto tal cual la chuleta (armario BT CM) marcado como *a
contrastar en campo*, sin decidirlo por cuenta propia.

**Qué se decidió y por qué:** ante la duda explícita del usuario, se
optó por no resolver la ambigüedad y dejarla anotada, siguiendo la
regla de no dar información por buena cuando no está confirmada.

---

## 2026-12-13 (5) — Arranca la Serie 447 a partir de la "Chuleta 447 fase 55"

**Qué se hizo:** el usuario pegó un PDF completo (46 páginas, Ramón
Ripoll, Dpto. de formación de Tarragona) con la chuleta de la serie
447 y pidió montarla. Se creó `serie-447.md` y 9 páginas hijas, con el
mismo patrón de frontmatter/orden ya usado en 448/449/470:

- `caracteristicas-generales.md` (-1): composición M+R+M, numeración
  (NCR/NCMP/NCMI), lados, equipos por coche, convertidores y EMERCON,
  tensiones, CESIS/velocímetro, señalinos, lazo de tracción.
- `averias.md` (0): eléctricas (batería, disyuntor, pantógrafo) y
  neumáticas (TDP, torres de secado, freno de estacionamiento) — usa
  ya la rejilla de categorías + averías plegables añadida en la
  entrada anterior.
- `freno.md` (1): servicio (3 canales), auxilio, urgencia,
  estacionamiento, hilo de lazo + by-pass, indicadores.
- `equipo-electrico.md` (2): servicios auxiliares, convertidores
  estáticos, EMERCON, batería/relé de mínima.
- `cabina-armarios.md` (3): situación de aparatos, cabina de
  conducción completa (climatización, lámparas, llave de caja de
  interruptores numerada 1–22, SCI), armarios eléctricos CM y CR.
- `paneles-neumaticos.md` (4): paneles CM/CR izquierda-derecha y
  procedimiento completo de puesta a tierra.
- `puertas.md` (5): condena de puerta normal y PMR, by-pass, WC.
- `acople-desacople.md` (6): Scharfenberg, desacople, acople.
- `remolques.md` (7): los 6 escenarios de remolque (empujada,
  remolcado con/sin derivación, con/sin batería, Scharfenberg
  compatible) + tablas de restricciones.
- `ica.md` (8): dispositivo ICA, rampas PMR, intercomunicadores IPU,
  modos SIV.

Se verificaron las 11 páginas en el navegador (incluida la nueva vista
de averías con rejilla y acordeón) sin errores de consola.

**Qué se decidió y por qué:** se repartió el contenido en 9 páginas
en vez de seguir literalmente el índice de 18 apartados del PDF,
agrupando temas afines (p. ej. cabina + armarios + situación de
aparatos en una sola página) para que coincida con el patrón ya usado
en las otras series, en vez de crear una página por cada epígrafe del
índice original.

**Problemas y cómo se resolvieron:** el documento tiene una
contradicción real en el código **2Q24**: en "pérdida de aire en
torres de secado" lo sitúa en el "armario BT del RC", y en "no libera
el freno de estacionamiento" lo sitúa en el "armario BT CM" para el
mismo código. Siguiendo la regla de no decidir por mi cuenta qué es
correcto, se transcribió tal cual y se marcó explícitamente como *"a
contrastar"* en `averias.md`, en vez de elegir una de las dos
ubicaciones.

**Pendiente:** confirmar en campo la ubicación real del
magnetotérmico 2Q24; seguir completando o corrigiendo la 447 según
vaya dictando más material el usuario.

---

## 2026-12-13 (4) — Rejilla de categorías + averías plegables en las páginas de averías

**Qué se hizo:** el usuario pidió que la página de averías de cada
vehículo también tuviera una rejilla con iconos para acceder más
directo, y que cada avería se pliegue (acordeón) en vez de mostrar
todo el texto seguido. Se creó un nuevo renderer dedicado en
`DocPage.tsx`:
- `parseAverias()` separa el cuerpo markdown de una página de averías
  (detectada por slug terminado en `/averias`) en una introducción y
  una lista de categorías (los `## Encabezado`), cada una con sus
  averías (los `### Nombre`) y su propio cuerpo.
- `AveriasView` pinta la introducción, una rejilla de categorías (2
  columnas, icono según el nombre: ⚡ eléctrico, 💨 neumático, 🛑
  freno, ⚙️ mecánico, 🛠️ genérico) y, debajo, cada categoría con sus
  averías como `<details>/<summary>` plegadas por defecto.
- Las categorías de la rejilla son botones que hacen scroll suave a
  su sección (`scrollIntoView`), no enlaces con `href="#..."`.

Se verificó en las tres páginas de averías ya existentes (448, 449,
470), cada una con categorías y conteos distintos, sin errores de
consola.

**Problemas y cómo se resolvieron:** la primera versión de los
botones de categoría eran enlaces `<a href="#cat-...">` — al probarlo
con Playwright, el clic navegaba a la Home en vez de hacer scroll,
porque la app usa `HashRouter` y el fragmento de la URL ya lo controla
el router de React (cualquier cambio de `#...` se interpreta como una
ruta nueva, no como un ancla de página). Se cambió a un `<button>`
con `onClick` que llama a `document.getElementById(...).scrollIntoView()`
directamente, sin tocar la URL — se volvió a probar y confirmó que la
URL no cambia y el scroll funciona.

---

## 2026-12-13 (3) — La rejilla de temas pasa a ir antes que el texto del cuerpo

**Qué se hizo:** el usuario pidió que, en los documentos con hijos que
no son una línea (vehículos sobre todo), la rejilla "Sistemas / temas"
aparezca primero y el texto del cuerpo (notas, avisos como "No tiene
valor reglamentario", explicaciones) vaya debajo, no al revés como
estaba. Se reestructuró el bloque de render en `DocPage.tsx`
extrayendo el cuerpo a una variable `bodyBlock` y colocándola antes o
después según `doc.meta.layout === 'linea'`: en las líneas (R15, R16,
R17, 200, Valencia, Tarragona) el texto introductorio sigue yendo
antes del acordeón de estaciones (no se tocó, tiene sentido ahí
explicar el sentido de la línea antes de listarlas); en el resto
(vehículos y cualquier doc sin layout de línea) el cuerpo pasa a ir
después de la rejilla.

---

## 2026-12-13 (2) — Eliminada la Serie 463 Civia (plantilla sin usar)

**Qué se hizo:** el usuario pidió quitar la Serie 463 Civia porque no
trabaja con ese material. Era una plantilla de ejemplo sin datos
reales (`serie-463-civia.md`, creada hace tiempo como "sustituye este
contenido por tus apuntes reales"), sin overrides activos ni
subcarpeta de temas — se borró directamente con `git rm`.

---

## 2026-12-13 (1) — Rejilla con iconos para acceder a los "temas" de un documento

**Qué se hizo:** el usuario dijo que quería empezar la serie 447
(tiene un PDF con sus características propias) pero no le convencían
"los modos de acceso" actuales — propuso un formato de rejilla con
iconos para acceder a los distintos elementos que componen un
vehículo. Se cambió la lista vertical de enlaces "Sistemas / temas"
(la que aparece en cualquier documento con hijos que no sea una
línea) por una rejilla de 2 columnas, cada tarjeta con un icono según
el tema (🛠️ averías, ⚡ eléctrico, ⚙️ mecánico, 💨 neumático, 🚨
socorro, 🔑 puesta en marcha, 🚪 puertas, 🎛️ cabina/armarios, 🚦
señales, ⏱️ velocidades, 💡 recomendaciones, etc., con 📄 genérico de
reserva si no coincide ninguno) — función nueva `childIcon()` en
`DocPage.tsx`, con el mismo patrón de coincidencia por regex que ya
usa `CATEGORY_STYLES` para las averías. Se verificó tanto en una serie
de vehículo (449) como en un documento de infraestructura sin layout
"linea" (línea de Tarragona) para confirmar que el cambio es genérico
y no rompe nada; las páginas con `layout: "linea"` (R15, R16, R17,
200, Valencia) no se tocan, siguen con su acordeón de estaciones.

**Problemas y cómo se resolvieron:** una primera captura a pantalla
completa (`fullPage`) hacía parecer que dos iconos (💡 y el genérico
📄) no se renderizaban — era solo la barra de navegación inferior fija
superponiéndose en el punto de scroll donde caía esa fila, un
artefacto conocido de las capturas `fullPage` con elementos `fixed`,
no un bug real. Se confirmó haciendo scroll manual a esa fila antes de
capturar.

**Pendiente:** la serie 447 en sí sigue sin contenido — el usuario
tiene un PDF con sus características propias listo para dictar en la
próxima entrada.

---

## 2026-12-01 (2) — Salida de L'Aldea-Perelló: mono bajo, agujas a 50, 65 y aviso de paso a nivel con ASFA 4

**Qué se hizo:** se añadió la secuencia de salida de la estación: la
señal de salida es de tipo **mono bajo** (sin foto, se preguntó y el
usuario confirmó usar el icono genérico de señal fija fundamental);
tras las operaciones con viajeros, si permite el paso, circular en
disposición de buscar el 65 al comienzo de la línea, porque primero
hay una indicadora de agujas a 50 y después el 65 (mismo icono ya
creado, reutilizado). Se añadió el aviso importante: acercarse a esa
velocidad porque, después, en la señal con su baliza de paso a nivel,
si se pasa a 40 km/h o menos con ASFA versión 4 dará paso a nivel
desprotegido y habrá que aplicar el procedimiento de paso a nivel.

---

## 2026-12-01 (1) — Arranca una tercera línea de infraestructura: "Línea de Valencia" (nombre pendiente)

**Qué se hizo:** el usuario introdujo una tercera línea de
infraestructura, distinta de la 200 y de la R16 (que es una línea de
servicio, no de infraestructura): la línea de alta velocidad de
Valencia, por la que circula el servicio hacia Tortosa y Vinaròs
(término) — en un punto se apartan hacia Tortosa (un BAU) por la vía
desviada de esa línea de alta velocidad, que para ellos es la vía
directa del ramal hacia Tortosa. El usuario avisó explícitamente de
que el nombre real de la línea y sus paradas se los daría más
adelante, así que se creó `linea-valencia.md` con el título
provisional **"Línea de Valencia (nombre por confirmar)"**, siguiendo
el mismo patrón ya usado para nombres de señal pendientes
(p. ej. "E-pendiente").

Se preguntó primero a qué estación pertenecía el primer punto
singular dictado (un anuncio de velocidad a 65 antes del andén), ya
que el usuario había mencionado "L'Aldea y El Perelló" juntos al
principio — la respuesta aclaró que es una única parada combinada,
dictada como **"L'Aldea Perello del Ebro"**, que se formateó como
**"L'Aldea-Perelló del Ebre"** siguiendo la convención de guion ya
usada para otras estaciones con nombre compuesto (p. ej.
Altafulla-Tamarit). Se creó el icono nuevo `anuncio-velocidad-65.svg`
(mismo patrón blanco que `anuncio-velocidad-55.svg`).

**Qué se decidió y por qué:** se preguntó dos veces antes de crear
nada — una para confirmar que había que montar una estructura nueva en
vez de encajarlo en la R16 ya existente, y otra para desambiguar a qué
estación pertenecía el primer punto — siguiendo la disciplina ya
establecida de no asumir la estructura de una línea nueva sin
confirmar.

**Pendiente:** nombre oficial de la línea de Valencia, sus extremos
reales, y las paradas que hace este servicio (el usuario dijo que lo
explicaría después).

---

## 2026-11-30 (3) — Arranca Garraf (Línea 200): procedimiento completo de la señal S2/2

**Qué se hizo:** nueva estación, Garraf, sin parada. Su único punto
documentado por ahora es la señal **S2/2** (en el montante, sin previa
y con difícil visibilidad), con el procedimiento completo que dictó el
usuario: la referencia es otra señal a mano derecha a la salida del
túnel (número aún pendiente), visible a lo largo de todo el túnel; si
esa referencia está en anuncio de parada, hay que disponerse a pasar
el andén de viajeros a 10 km/h y buscar la señal del pescante mientras
se supera el andén; el pescante tiene dos señales pegadas (izquierda =
circulación banalizada, suele estar en parada; derecha = la nuestra),
y hay que cerciorarse repetidas veces de que la nuestra permite el
paso mientras se cruza el andén.

**Pendiente:** falta la numeración de la señal de referencia a la
salida del túnel; también sigue pendiente confirmar en El Prat si la
frenada de E5 es respecto a S1/1A o S1/3A.

---

## 2026-11-30 (2) — S2/2, S1/1A y S1/3A: más señales sin baliza previa en El Prat

**Qué se hizo:** se añadieron en El Prat de Llobregat (Línea 200) la
señal **S2/2** (final de andén, vía II, sentido par, a la izquierda) y
la mención conjunta de las señales de salida **S1/1A** y **S1/3A** —
las tres comparten la misma anomalía que E5: ninguna dispone de baliza
previa. Se reutilizó el icono `atencion-punto-singular.svg` en los
tres casos.

---

## 2026-11-30 (1) — Arranca la Línea 200 (infraestructura), distinta de las líneas R de servicio

**Qué se hizo:** el usuario introdujo un concepto nuevo para la app:
distinguir **línea de servicio** (las R que ya teníamos: R15, R16,
R17...) de **línea de infraestructura** (la numeración real de Adif/
Renfe Infraestructuras, p. ej. la **línea 200**, Barcelona-Estació de
França ↔ Sant Vicenç de Calders). Varias líneas de servicio confluyen
en los mismos tramos de una línea de infraestructura, así que sus
puntos singulares deben documentarse una vez por línea de
infraestructura, no duplicados en cada línea de servicio. El usuario
aclaró que esta distinción de nombres ("línea de servicio" / "línea de
infraestructura") es terminología de trabajo que propuse yo durante la
conversación, no necesariamente la oficial de Renfe/Adif — queda
pendiente de confirmar o corregir si él conoce los términos reales.

Se creó la estructura nueva `linea-200.md` (layout "linea", mismo
patrón que las R) + `linea-200/el-prat-de-llobregat.md` (primera
estación), con el primer punto singular dictado: señal **E5** (segunda
señal de entrada, vía I, sentido impar, situada a la izquierda), que
**no dispone de baliza previa** — una anomalía respecto al resto de
señales documentadas, que sí llevan previa. Para marcar visualmente
este tipo de puntos singulares/peligrosos se creó un icono nuevo,
`atencion-punto-singular.svg` (triángulo rojo de atención con
exclamación), pensado para reutilizarse en cualquier línea cuando haya
algo fuera de lo normal que destacar.

**Qué se decidió y por qué:** se preguntó explícitamente si crear ya
la estructura de línea 200 o esperar a que el usuario terminara de
explicar el plan completo de reestructuración, dado que había avisado
de que "a lo mejor tenemos que rehacer partes de la aplicación" — el
usuario confirmó crearla ya.

**Pendiente:** el usuario mencionó una segunda referencia (el punto
donde empezar a frenar yendo en anuncio de parada, probablemente la
señal anterior a E5) que no confirmó por no recordarla en el momento —
queda pendiente de que la dé la próxima vez. También queda pendiente
el resto del plan de reestructuración entre líneas de servicio y de
infraestructura que el usuario fue avisando que vendría.

---

## 2026-11-29 (4) — Texto literal del amarillo intermitente (sin pantalla)

**Qué se hizo:** se actualizó el significado de "Amarillo intermitente"
(la fila sin pantalla) al literal exacto dado por el usuario: "Ponerse
en condiciones de parar ante la señal siguiente (no contabilizándose a
estos efectos las señales de retroceso) o un final de vía, situados a
corta distancia", en vez del resumen genérico "Preanuncio de parada".

---

## 2026-11-29 (3) — Corrección: la pantalla va con amarillo fijo, no intermitente

**Qué se hizo:** el usuario corrigió que la fila de "preanuncio con
pantalla" usaba el icono de amarillo **intermitente**, cuando en
realidad es amarillo **fijo** el que lleva la pantalla de velocidad
debajo. Se creó el icono correcto `amarillo-fijo-pantalla.svg`
(sustituye a `amarillo-intermitente-pantalla.svg`, que queda sin usar)
y se actualizó el texto al literal exacto que dio el usuario: "Ordena:
no exceder la velocidad en km/h que indique el número de la pantalla
al pasar por la señal siguiente, salvo que ésta última ordene vía
libre o vía libre condicional (no contabilizándose a estos efectos las
señales de retroceso)." Se generalizó el regex de `ContentImage` en
`DocPage.tsx` de `amarillo-intermitente-pantalla` a
`amarillo-\w+-pantalla`, para cubrir cualquier variante futura de luz
amarilla + pantalla sin tener que tocar el código de nuevo.

---

## 2026-11-29 (2) — Señales de retroceso con función de indicadora de entrada

**Qué se hizo:** se añadieron dos filas nuevas en `senales-aspectos.md`:
las señales de retroceso que hacen funciones de indicadora de entrada,
con dos focos blancos — uno debajo del otro para vía directa, uno al
lado del otro para vía desviada. Se crearon los iconos
`senal-retroceso-via-directa.svg` y `senal-retroceso-via-desviada.svg`
(mismo estilo de panel negro que los indicadores de entrada ya
existentes, pero con dos focos en vez de cuatro).

---

## 2026-11-29 (1) — Nuevo aspecto: amarillo intermitente con pantalla de velocidad debajo

**Qué se hizo:** en `senales-aspectos.md` se añadió una fila nueva,
distinta del "amarillo intermitente" simple ya existente: cuando lleva
una pantalla de velocidad debajo, además de preanuncio de parada
indica pasar la señal siguiente a la velocidad que marca esa pantalla.
Se creó el icono nuevo `amarillo-intermitente-pantalla.svg` (la luz
intermitente ya existente + una pantalla eléctrica en blanco debajo,
sin valor fijo al ser la leyenda genérica) y se ajustó `ContentImage`
en `DocPage.tsx` para que use el mismo tratamiento alto/ancho-automático
que la señal con pajarita, al ser un icono compuesto más alto que
ancho.

---

## 2026-11-25 (1) — Nueva bandeja de notas (`/notas`) para dictar sin sesión abierta

**Qué se hizo:** sesión aparte dedicada a resolver dos cosas no
relacionadas con el contenido de las líneas:
- El usuario se olvidó de su contraseña para editar desde la app. Se le
  guio para recuperarla desde el panel de Supabase (Authentication →
  Users → clic en el email → "Send password recovery"); el enlace del
  correo apuntaba a `localhost` (Site URL mal configurada para
  producción) y luego saltó el límite de envíos de email de Supabase
  (plan gratuito). Se le dio como alternativa fijar la contraseña
  directamente vía la Admin API de Supabase con la `service_role`/`secret`
  key (comando `curl` desde su propio `cmd`, sin que la clave pasara
  nunca por este chat).
- El usuario pidió una forma de enviar información a Claude sin tener
  una sesión de Claude Code abierta (p. ej. dictando desde el móvil
  mientras conduce). Como no hay forma de que la app "llame" a una
  sesión en tiempo real, se montó una bandeja asíncrona: tabla nueva
  `dictation_notes` en Supabase (lectura pública, escritura solo
  autenticado — igual que `doc_overrides`), página nueva `/notas`
  (`src/pages/Notes.tsx`, `src/lib/notes.ts`) con un textarea para
  apuntar notas sueltas desde el móvil y lista de pendientes/procesadas,
  e icono nuevo "📝 Notas" en la barra de navegación inferior
  (`src/components/Layout.tsx`). Documentado en `ARQUITECTURA.md`
  (apartado 7): Claude **nunca escribe** en esta tabla, ni para marcar
  procesada una nota — solo lee con la anon key y le pide al usuario
  que marque/borre desde la app tras incorporar cada nota al contenido
  real.

**Qué se decidió y por qué:** escritura restringida a usuarios
autenticados y lectura pública, replicando exactamente el patrón ya
usado por `doc_overrides`, para no introducir un modelo de permisos
nuevo. Marcar como "procesada" lo hace el usuario desde la app, nunca
Claude vía API, porque Claude solo dispone de la anon key (sin sesión
de usuario) y las políticas RLS no se lo permiten — eso mantiene la
tabla protegida de escritura no autenticada aunque la anon key se use
libremente para leer.

**Pendiente:** el usuario tiene que ejecutar el SQL actualizado de
`supabase/schema.sql` (la sección 3, tabla `dictation_notes`) en el
SQL Editor de su proyecto de Supabase — la tabla no existe todavía en
producción. Recordarle hacerlo antes de usar `/notas` por primera vez.
También hay que revisar la "Site URL" de Supabase (Authentication →
URL Configuration), que apuntaba a `localhost` en vez de al dominio de
producción — causó el error `ERR_CONNECTION_REFUSED` al pulsar el
enlace de recuperación de contraseña.

---

## 2026-11-07 (26) — Señal avanzada real: cambio de canal 62, en anuncio de precaución

**Qué se hizo:** se añadió la señal **Avanzada** (la real, distinta de
la intermedia ya documentada): tiene un cambio de canal al 62 y suele
estar en anuncio de precaución (verde-amarillo). Se creó el icono
`cambio-canal-62.svg` y se reutilizó `verde-amarillo.svg`.

---

## 2026-11-07 (25) — Corrección: es intermedia absoluta, no la avanzada; iconos de pantallas de 3 y 2 rayas

**Qué se hizo:** el usuario corrigió que la señal recién añadida no es
la avanzada de Barcelona-Estació de França, sino una **intermedia
absoluta** situada entre las pantallas de proximidad de tres rayas y
dos rayas de la (verdadera) avanzada. Se renombró el grupo a
"Intermedia *(nombre por confirmar)*" y se añadió "Señal — intermedia,
absoluta." Se crearon dos iconos nuevos, `pantalla-proximidad-3-rayas.svg`
y `pantalla-proximidad-2-rayas.svg` (rayas diagonales discretas,
contables, a diferencia del patrón de rayas continuo del icono
`senal-proximidad-avanzada.svg` ya existente), para poder distinguir
visualmente el número de rayas de cada pantalla.

**Pendiente:** confirmar el nombre/número real de esta señal
intermedia, y documentar la avanzada real de Estació de França más
adelante.

---

## 2026-11-07 (24) — Arranca el tramo Passeig de Gràcia → Estació de França

**Qué se hizo:** se empezó a rellenar
`tramo-barcelona-passeig-de-gracia-barcelona-estacio-de-franca.md`
(hasta ahora "Pendiente de completar"): baliza previa de la señal
avanzada de Barcelona-Estació de França, en curva a derechas, con una
nota de seguridad importante: como no se ve el aspecto de la señal,
hay que ir siempre en condiciones de parar aunque la baliza cante vía
libre (nota con ⚠️ inline, no el bloque de alerta roja reservado para
avisos de tipo "no podemos irnos sin X").

**Pendiente:** seguir completando este tramo.

---

## 2026-11-07 (23) — Señal de velocidad máxima 60 tras el desvío, con nota de atención

**Qué se hizo:** se añadió la señal de velocidad máxima de 60 km/h
después del desvío, con una nota de atención (⚠️) porque se viene en
secuencia con un anuncio de parada (el de E2/2A). Se usó el emoji ⚠️
dentro del texto, no el bloque de alerta roja reservado para avisos
operativos críticos tipo "no podemos irnos sin X".

---

## 2026-11-07 (22) — Aspectos en las señales de entrada: verde-amarillo en E2, amarillo en E2/2A

**Qué se hizo:** se añadió el icono de aspecto ![verde y amarillo]
(`verde-amarillo.svg`, anuncio de precaución) junto a la señal E2, y
el de amarillo fijo (`amarillo-fijo.svg`, anuncio de parada) junto a
E2/2A, reutilizando los iconos ya existentes de `senales-aspectos.md`.

---

## 2026-11-07 (21) — Segunda señal de entrada E2/2A a la Bifurcación Aragón

**Qué se hizo:** se añadió **E2/2A**, segunda señal de entrada a la
Bifurcación Aragón: baliza previa después de unos cambios, señal
similar a E2 (icono genérico, ya que no se confirmó si también es de
tipo pajarita ni su valor), e indicadora de dirección eléctrica con la
F, delante de la señal, igual que en E2.

**Pendiente:** confirmar si la señal E2/2A también es de tipo pajarita
y, si es así, su valor.

---

## 2026-11-07 (20) — Indicador de agujas diagonal, recuerda los 40 ya establecidos

**Qué se hizo:** el usuario mandó una foto de un indicador negro con
flecha diagonal y un valor de ejemplo ("90") y dictó que, más
adelante, hay una indicadora de posición de agujas de este tipo que
recuerda que esas agujas son a 40 km/h — el mismo valor ya establecido
por la pajarita de E2, no un valor nuevo. Se creó el icono
`indicador-agujas-diagonal-40.svg` (cuadrado negro, flecha diagonal
blanca hacia arriba-derecha, número 40) y se añadió como punto nuevo
al final de la página.

---

## 2026-11-07 (19) — Corregida la pajarita de E2: 40, no 45

**Qué se hizo:** el usuario corrigió el valor de la pajarita de la
señal de entrada E2 (grabado en un túnel, con mala visibilidad): es
**40**, no 45. Se creó el icono `senal-con-pajarita-40.svg` (mismo
patrón compuesto que el de 45) y se actualizó el texto.

---

## 2026-11-07 (18) — Reestructurada Passeig de Gràcia: Estacionamiento primero, 55 entre Previa y Señal, pajarita en E2

**Qué se hizo:** el usuario corrigió el orden porque la señal de
velocidad máxima 55 está después del andén de viajeros, no antes: en
`barcelona-passeig-de-gracia.md`, "Estacionamiento" pasa a ser el
primer punto de la página (antes de E2), y el 55 deja de ser el
nivel superior que envuelve a E2 para convertirse en un punto
intermedio dentro de **E2**, entre su Previa y su Señal. Además, el
usuario aclaró que el aspecto de la señal de entrada es de **pajarita
a 45** (no un semáforo simple) — se reutilizó el icono compuesto
`senal-con-pajarita-45.svg` ya existente, sin crear uno nuevo.

**Qué se decidió y por qué:** se preguntó primero si E2 entero debía
moverse antes del 55 o solo la línea de estacionamiento, dado que ya
se habían corregido estructuras similares varias veces en esta sesión
— la respuesta aclaró una estructura distinta a ambas opciones
planteadas (55 dentro de E2, no fuera), así que se siguió literalmente
lo que pidió el usuario en vez de forzar la convención habitual de
"nivel superior = solo velocidad" para esta página concreta.

**Pendiente:** seguir completando Barcelona-Passeig de Gràcia.

---

## 2026-11-07 (17) — Baliza previa de la señal avanzada E'2

**Qué se hizo:** se añadió la baliza previa de E'2, justo después de
pasar la pantalla de proximidad de dos líneas, antes de la línea de la
señal (siguiendo el patrón Previa → Señal).

---

## 2026-11-07 (16) — Correcciones: E'2 es avanzada (no intermedia) y el anuncio de 55 es blanco

**Qué se hizo:** tras una pausa (se paró el codespace con `gh
codespace stop` a petición del usuario para no consumir cuota de
GitHub, y se retomó en una nueva sesión), el usuario corrigió dos
detalles: la señal **E'2** no es "intermedia, absoluta" sino la
**avanzada** de la Bifurcación Aragón — se corrigió el texto; y el
icono `anuncio-velocidad-55.svg` tenía fondo amarillo y debe ser
blanco — se cambió el `fill` del círculo a `#ffffff`.

---

## 2026-11-07 (15) — Arranca Barcelona-Passeig de Gràcia: E2 de la Bifurcación Aragón

**Qué se hizo:** el usuario explicó el criterio de corte en esta zona:
las bifurcaciones tienen consideración de estación en el reglamento,
pero la ruta de la app está delimitada por paradas, así que se hace
una salvedad: el tramo desde Sants termina en la señal avanzada de la
Bifurcación Aragón (que ya es **E'2**, sin cambios), y el detalle de
Barcelona-Passeig de Gràcia cubre hasta la señal de entrada de la
Bifurcación Aragón. Se arrancó `barcelona-passeig-de-gracia.md` con
una velocidad de referencia de **55** (icono nuevo
`velocidad-maxima-55.svg`) y la señal **E2** de entrada a la
Bifurcación Aragón: baliza previa en mitad del andén (suele estar en
anuncio de precaución, se ve desde el andén), indicadora de dirección
eléctrica con la **F** de Francia (icono nuevo
`indicadora-direccion-f.svg`, mismo patrón que la B de Barcelona), y
el estacionamiento casi al final del andén, antes de la marca amarilla
del número 2.

**Qué se decidió y por qué:** se preguntó primero dónde iba este
contenido, dado el historial de confusiones en este límite
estación/tramo — la respuesta aclaró el criterio general para toda
esta zona de bifurcaciones, no solo para este punto.

**Pendiente:** seguir completando Barcelona-Passeig de Gràcia.

---

## 2026-11-07 (14) — Corregido el nombre: 1214 era en realidad la avanzada E'2

**Qué se hizo:** el usuario corrigió que la señal recién añadida como
"1214" es en realidad la propia señal avanzada **E'2** de la
bifurcación (la misma que anuncian las pantallas de proximidad de
6271). Se renombró el grupo de "1214" a "E'2", sin tocar el resto del
texto (intermedia, absoluta, antes de entrar al andén de viajeros).

---

## 2026-11-07 (13) — Señal intermedia 1214, absoluta, antes del andén de viajeros

**Qué se hizo:** se añadió la señal **1214** (intermedia, absoluta),
justo antes de entrar al andén de viajeros, con el icono genérico de
señal fija fundamental. El usuario dio el nombre justo después de
dictarla, así que se formateó directamente como grupo con nombre.

---

## 2026-11-07 (12) — Primera pantalla de proximidad a la avanzada de la bifurcación

**Qué se hizo:** el usuario mandó una foto de un poste con travesaño y
un panel ámbar con una flecha/galón negro apuntando a la izquierda, y
dictó que está justo antes del anuncio de velocidad de 55 de la señal
6271: es la primera pantalla de proximidad a la avanzada de la
bifurcación (sugiere que puede haber más de una, numeradas). Se creó
el icono nuevo `pantalla-proximidad-bifurcacion-1.svg` y se ajustó
`ContentImage` para que los iconos `pantalla-proximidad-*` usen ancho
automático (igual que los de cambio de canal), al ser apaisados.

**Pendiente:** confirmar si hay una segunda pantalla de proximidad
más adelante en la bifurcación.

---

## 2026-11-07 (11) — Señal de 6269 permisiva, y 6271 con anuncio de velocidad 55

**Qué se hizo:** la señal 6269 es permisiva igual que 6267 (reutiliza
`senal-permisiva.svg`) y sigue sin referencias de ubicación. Se añadió
la siguiente, **6271**, también permisiva, con un anuncio de velocidad
a 55 km/h entre su baliza previa y la señal. Se creó un icono nuevo,
`anuncio-velocidad-55.svg` (círculo amarillo simple, mismo patrón que
`anuncio-ltv-110.svg`, sin ser necesariamente una LTV). Al crearlo se
detectó que su nombre coincidía con el patrón usado para los paneles
de velocidad apilados (`anuncio-velocidad-\d`) en `DocPage.tsx`, lo
que le habría aplicado el tamaño alto/ancho-automático pensado para
esos paneles en vez del tamaño normal de icono simple — se ajustó el
regex a `\d+-\d` (dos números) para que solo capture los paneles
apilados de verdad.

---

## 2026-11-07 (10) — Señal 6269 con su previa

**Qué se hizo:** se añadió la señal **6269** con su baliza previa,
anidada bajo el 60, justo después del cambio de canal 69.

**Pendiente:** ubicación y detalle de la señal 6269 en sí (aún no
dictados).

---

## 2026-11-07 (9) — S2/13-14 vuelve a la estación; la señal permisiva se llama 6267

**Qué se hizo:** el usuario aclaró que S2/13-14 sigue dentro de los
límites de Barcelona-Sants (tercera corrección de este límite en la
zona) — se movió de vuelta a `barcelona-sants.md`, anidada bajo el
grupo del 60 junto a IA25. En el tramo hacia Passeig de Gràcia se quitó
la nota "salimos de Barcelona-Sants a velocidad máxima" del 60 (ya no
aplicaba) y se dio nombre a la señal permisiva pendiente: **6267**,
reformateada igual que el resto de señales con nombre (grupo en
negrita con Previa y Señal anidadas, en vez de líneas sueltas).

**Qué se decidió y por qué:** dado que este límite estación/tramo
lleva corrigiéndose varias veces seguidas, conviene preguntar
explícitamente la próxima vez que se dicte un punto cerca de esta
transición, en vez de inferirlo de la estructura del texto.

---

## 2026-11-07 (8) — Añadida la señal permisiva tras los cambios de talón

**Qué se hizo:** se añadió la línea "Señal — permisiva" justo después
de su baliza previa, en el tramo Barcelona-Sants → Passeig de Gràcia,
reutilizando el icono `senal-permisiva.svg` ya existente (el mismo
creado para la señal 54 del tramo Tarragona-Altafulla).

---

## 2026-11-07 (7) — Corregido el límite estación/tramo: 60 e IA25 vuelven a Barcelona-Sants

**Qué se hizo:** el usuario se dio cuenta de que se había confundido:
la señal de velocidad máxima 60 y la indicadora IA25 siguen dentro de
los límites de la estación de Barcelona-Sants; el tramo hacia Passeig
de Gràcia empieza realmente en **S2/13-14**. Se movieron el 60 e IA25
de vuelta a `barcelona-sants.md` (como nuevo grupo de nivel superior,
después de "Suelen meternos por la desviada"), y
`tramo-barcelona-sants-barcelona-passeig-de-gracia.md` se reescribió
para empezar directamente en un 60 de salida (velocidad heredada de la
estación) con S2/13-14 como primer punto anidado.

**Qué se decidió y por qué:** segunda vez que el límite
estación/tramo se corrige en esta zona (antes con el bloque del túnel
completo, ahora con el 60/IA25) — señal de que conviene preguntar el
límite exacto la próxima vez que se dicte algo cerca de una transición
de estación a tramo, en vez de asumirlo por la forma del texto.

---

## 2026-11-07 (6) — Nombrada la indicadora eléctrica de agujas como IA25

**Qué se hizo:** la indicadora eléctrica de posición de agujas a vía
directa, en mitad del túnel, pasa a tener nombre propio: **IA25**. Se
convirtió en grupo con nombre (como S2/13-14) y se referenció por
nombre en la baliza previa de S2/13-14 que viene justo después.

---

## 2026-11-07 (5) — Señal de velocidad máxima 60 cierra el grupo del 45

**Qué se hizo:** revisando el tramo Barcelona-Sants → Passeig de
Gràcia, el usuario añadió una señal de velocidad máxima de 60 justo
antes de la indicadora eléctrica de posición de agujas. Al ser una
señal absoluta, se le dio su propio grupo de nivel superior (nuevo
**60**, icono `velocidad-maxima-60.svg`), cerrando el 45 y pasando
todo lo que ya había después (indicadora, S2/13-14, cambios de talón,
previa de la señal permisiva, cambio de canal 69) a anidarse bajo este
nuevo 60.

---

## 2026-11-07 (4) — Movido el tramo del túnel a Barcelona-Sants → Passeig de Gràcia

**Qué se hizo:** el usuario avisó de que el bloque final de
`barcelona-sants.md` (indicadora de posición de agujas en el túnel,
señal S2/13-14, cambios de talón, previa de la siguiente señal
permisiva y cambio de canal 69) en realidad ya pertenece al siguiente
tramo, Barcelona-Sants → Barcelona-Passeig de Gràcia, no a la
estación. Se trasladó tal cual a
`tramo-barcelona-sants-barcelona-passeig-de-gracia.md`, manteniendo el
45 como velocidad de salida de la estación (nivel superior del
tramo). Barcelona-Sants queda ahora terminando en "Suelen meternos por
la desviada."

**Pendiente:** seguir completando el tramo Barcelona-Sants →
Barcelona-Passeig de Gràcia.

---

## 2026-11-07 (3) — Descripción del 45 más breve

**Qué se hizo:** el usuario pidió recortar la nota del grupo del 45 a
solo lo esencial ("justo después de la señal de entrada E12 y justo
antes de las agujas"), quitando "velocidad de referencia en la
estación. Señal de velocidad máxima,", para mantener descripciones
breves como en el resto de la línea.

---

## 2026-11-07 (2) — Reordenado Barcelona-Sants: E12 primero, 45 blanco de referencia, icono combinado señal+pajarita

**Qué se hizo:** el usuario pidió reordenar y limpiar la estación,
que había quedado desordenada tras las correcciones anteriores:
- El nivel superior pasa a ser un **45 blanco** (icono
  `velocidad-maxima-45.svg`, no la pajarita amarilla), como velocidad
  de referencia de la estación, con la descripción de dónde está esa
  señal de velocidad máxima incorporada en su propia línea (justo
  después de E12, justo antes de las agujas).
- **E12** pasa a ser el primer punto anidado, ya que "la estación
  empieza con la señal de entrada E12".
- Se creó un icono compuesto nuevo, `senal-con-pajarita-45.svg`
  (semáforo de 3 luces + pajarita con el 45 debajo, unidos por el
  mismo vástago, replicando la foto original), que sustituye al icono
  suelto `senal-fija-fundamental.svg` en las líneas "Señal" de S2/13 y
  S2/13A — ya no hace falta repetir "con pajarita a 45" en el texto,
  lo muestra el propio icono. El icono suelto `pajarita-45.svg` queda
  sin usar (no se borra, por si se reutiliza).
- Se quitó la explicación de "verde y amarillo" (icono y texto) de la
  nota del 45, ya que no hacía falta repetirla aquí — el significado
  general ya quedó documentado en `senales-aspectos.md`.
- Se ajustó `ContentImage` en `DocPage.tsx` para que los iconos
  `senal-con-pajarita-*` usen `h-12 w-auto` (como los paneles de
  velocidad apilados), al ser mucho más altos que anchos.

**Pendiente:** seguir completando Barcelona-Sants.

---

## 2026-11-07 (1) — Corrección del significado de la pajarita, aspecto verde-amarillo nuevo, E12 y 45

**Qué se hizo:** el usuario corrigió e hizo preguntas que resolvieron
varias cosas a la vez, tras un vaivén de aclaraciones:
- El significado de la pajarita de 45: NO es "la velocidad general del
  tramo", sino una indicación condicional — cuando la señal muestra
  **anuncio de precaución** (verde y amarillo encendidos a la vez), las
  agujas situadas después de la señal siguiente se pasan a la velocidad
  que marca la pajarita. Se reescribió la nota del grupo del 45 en
  `barcelona-sants.md` para reflejarlo, y se creó el icono nuevo
  `verde-amarillo.svg` (dos círculos, verde y amarillo, mismo estilo que
  el resto de aspectos) para ilustrarlo.
- El valor del tramo SÍ sigue siendo 45 (el usuario dijo primero que era
  60, pero tras revisar confirmó que era 45; no se cambió el nivel
  superior).
- `senales-aspectos.md` tenía mal el significado de "Verde intermitente":
  decía "Vía libre con limitación en el próximo cambio de aguja" y debe
  decir "Vía libre condicional. No exceder los 160 km/h al pasar por la
  señal siguiente, salvo que esta última ordene vía libre." Se corrigió,
  y se añadió la fila nueva de "Verde y amarillo (a la vez)" = "Anuncio
  de precaución", que no existía.
- Se añadió la señal **E12** (de entrada, nueva, sin aspecto confirmado
  — icono genérico) y, justo después y antes de las agujas, una señal
  de velocidad máxima de **45** (icono nuevo `velocidad-maxima-45.svg`),
  ambas nuevas, ubicadas antes de S2/13A.
- Se añadió también la baliza previa de S2/13 (la primera señal de
  salida), justo antes de la marca amarilla de suelo del andén con el
  número 1 (punto de parada de composiciones simples).

**Qué se decidió y por qué:** se preguntó dos veces para desenredar a
qué señal se refería "la señal... justo después de E12" (no eran
S2/13 ni S2/13A, sino una tercera señal de velocidad máxima de 45),
en vez de adivinar y arriesgarse a mezclar señales como ya pasó antes
con E4T.

**Pendiente:** seguir completando Barcelona-Sants y confirmar el
aspecto real de E12 cuando el usuario tenga foto.

---

## 2026-11-06 (13) — Cambio de canal 69 en Barcelona-Sants

**Qué se hizo:** se añadió el letrero de cambio de canal al **canal
69**, justo a continuación de la previa de la señal permisiva. Se creó
`cambio-canal-69.svg` con el mismo patrón que `cambio-canal-61.svg`
(curiosamente, el valor real coincide con la foto de referencia
"CANAL 69" que el usuario mandó como plantilla hace varias entradas).

---

## 2026-11-06 (12) — Cambios de talón y previa de la siguiente señal permisiva (sin nombre aún)

**Qué se hizo:** se añadieron, anidados bajo el 45, unos cambios de
talón y la baliza previa de la siguiente señal permisiva, justo
después de los cambios. Como el usuario no ha dado el nombre de esa
señal todavía, se dejó sin encabezado en negrita (a diferencia de
S2/13, S2/13A o S2/13-14), solo como línea de baliza previa suelta.

**Pendiente:** nombre y señal en sí de esta próxima señal permisiva.

---

## 2026-11-06 (11) — Señal S2/13-14 en el túnel (Barcelona-Sants)

**Qué se hizo:** se añadió, anidada bajo el 45, la señal **S2/13-14**:
baliza previa inmediatamente después de la indicadora eléctrica de
posición de agujas, con la señal más adelante siguiendo el túnel, y
es absoluta. Como no se dio el aspecto físico de la señal, se dejó la
línea "Señal — absoluta." sin icono, a la espera de que se confirme su
tipo.

**Pendiente:** aspecto/icono de la señal S2/13-14; seguir completando
Barcelona-Sants.

---

## 2026-11-06 (10) — Indicadora eléctrica de posición de agujas en mitad del túnel (Barcelona-Sants)

**Qué se hizo:** se añadió, anidada bajo el grupo del 45 en
Barcelona-Sants, una indicadora de posición de agujas a vía directa en
mitad del túnel. Como había dos iconos candidatos (flecha maciza vs.
flecha fina discontinua "eléctrica"), se preguntó antes de elegir; el
usuario confirmó que es del tipo eléctrico, así que se reutilizó
`indicador-posicion-agujas.svg` (el mismo del tramo
Altafulla-Torredembarra), sin crear ninguno nuevo.

---

## 2026-11-06 (9) — Salto a Barcelona-Sants: pajarita 45, S2/13, S2/13A e indicadora de dirección B

**Qué se hizo:** el usuario saltó directamente a la estación de
Barcelona-Sants (quedan muchas estaciones/tramos intermedios de la
R15 aún "Pendiente de completar" entre Altafulla y aquí). Mandó una
foto de una "pajarita" (señal fija fundamental con un rombo amarillo
con cola apuntando hacia abajo, debajo, marcando una velocidad) y
dictó: por vía general, dos señales de salida (**S2/13**, al final del
andén, y **S2/13A**, en el lugar donde debería estar el piquete entre
esta vía y la desviada), ambas con pajarita a **45 km/h**; suelen
meternos por la desviada. Se creó el icono nuevo `pajarita-45.svg`
(rombo + cola, mismo estilo que los demás carteles amarillos) y se
reutilizó `senal-fija-fundamental.svg` para el cabezal de cada señal.
A mitad de turno, el usuario añadió que ambas señales tienen también
una indicadora de dirección eléctrica con la letra **B** (Barcelona) —
se creó `indicadora-direccion-b.svg` (panel negro con "B" en blanco,
estilo "pantalla eléctrica") y se añadió a ambas.

**Pendiente:** completar las estaciones y tramos intermedios de la R15
que quedan pendientes entre Altafulla-Tamarit y Barcelona-Sants, y el
resto de Barcelona-Sants.

---

## 2026-11-06 (8) — Usada la indicadora de posición de agujas (icono nuevo) e Itinerarios de Salida

**Qué se hizo:** se añadieron, anidadas bajo el 160 del tramo
Altafulla-Tamarit → Torredembarra: unas agujas de talón, y la
indicadora eléctrica de posición de agujas a vía directa para las
agujas de punta siguientes — usando por fin el icono
`indicador-posicion-agujas.svg` (flecha fina discontinua) que el
usuario había adelantado como "para la siguiente descripción". Se
anotó también la regla operativa: si está encendida (que suele
estarlo), se evita aplicar la norma de Itinerarios de Salida prescrita
para las agujas que puedan desviar (las de punta).

**Pendiente:** seguir completando el tramo Altafulla-Torredembarra.

---

## 2026-11-06 (7) — Velocidad 160 explícita en Altafulla-Tamarit y arranca el tramo a Torredembarra

**Qué se hizo:** antes de dictar el primer punto del nuevo tramo
Altafulla-Tamarit → Torredembarra (un anuncio, no una velocidad
absoluta), se preguntó a qué velocidad se circula para poder ponerla
como viñeta de nivel superior. El usuario confirmó **160 km/h** y
señaló que la propia estación de Altafulla-Tamarit tampoco tenía la
velocidad indicada — se corrigió también ahí, añadiendo un nuevo nivel
superior "160" del que ahora cuelgan todos los puntos que ya existían
(agujas de talón, agujas de punta, estacionamiento, S2/2, nota de la
indicadora de salida). En el nuevo tramo se creó el primer punto:
**160** de salida, con la indicadora de anuncio de LTV-CSV a 60 km/h
anidada debajo (reutilizando `anuncio-ltv-csv-60.svg`), justo al
superar la señal de salida.

**Qué se decidió y por qué:** se preguntó antes de asumir un valor de
velocidad en vez de dar por sentado 135 u otro valor, ya que el inicio
de un tramo sin velocidad explícita es justo el tipo de ambigüedad que
no se debe rellenar a ciegas.

**Pendiente:** el icono nuevo `indicador-posicion-agujas.svg` (flecha
fina discontinua) sigue sin usarse — el usuario dijo que iría "en la
siguiente descripción", aún por dictar. Seguir completando el tramo
Altafulla-Torredembarra.

---

## 2026-11-06 (6) — Señal de salida S2/2 en Altafulla-Tamarit

**Qué se hizo:** se añadió la señal de salida **S2/2** (nombre
reutilizado, señal distinta de la S2/2 de Tarragona): baliza previa al
comienzo del andén, y la señal en sí bastante alejada del andén
(aunque se ve bien), del tipo con indicador de rebase autorizado —
mismo icono `senal-entrada.svg` ya usado para este tipo de señal. Se
añadió también, como nota general de la estación (no ligada a S2/2),
que Altafulla-Tamarit no tiene indicadora de salida.

**Pendiente:** seguir completando Altafulla-Tamarit.

---

## 2026-11-06 (5) — Alerta roja para avisos operativos críticos (OTs en Altafulla-Tamarit)

**Qué se hizo:** se añadió el punto de estacionamiento en Altafulla-Tamarit
(final del andén, marca amarilla con el número 1) y, a petición
explícita del usuario, un aviso que destaque visualmente: en esta
estación dan las OTs y no se puede salir sin recibirlas. Se creó un
nuevo componente `AlertBlockquote` en `DocPage.tsx` (usado en ambas
instancias de `ReactMarkdown`, la de documento normal y la de
`LineaNodo`): una cita de Markdown (`>`) que empiece por 🚨 se pinta en
rojo (fondo rojo oscuro, borde y texto rojos), distinta del estilo
naranja/neutro que ya usan las citas normales (como el aviso "⚠️ Punto
crítico" de `linea-tarragona/estaciones.md`, que se deja intacto). Se
quitó la regla CSS genérica `.prose-content blockquote` de
`index.css` porque ahora el componente aplica el estilo completo en
ambos casos.

**Qué se decidió y por qué:** se reutilizó el emoji ⚠️ ya existente
para avisos importantes normales, y se reservó 🚨 como marcador nuevo
específico para alertas operativas graves (tipo "no te puedes ir sin
X"), para no cambiar el aspecto de avisos ya existentes en el resto
del contenido. Se verificó explícitamente en el navegador que el aviso
antiguo de `linea-tarragona/estaciones.md` seguía viéndose igual tras
el cambio.

**Pendiente:** usar el marcador 🚨 en el futuro para cualquier otro
aviso operativo crítico similar (p. ej. otros puntos donde no se pueda
salir sin una autorización).

---

## 2026-11-06 (4) — Corregidos los iconos de vía directa/desviada (estaban intercambiados)

**Qué se hizo:** el usuario avisó de que el icono mostrado como "vía
directa" era en realidad el de "vía desviada": los dos patrones de
luces (arriba encendidas / abajo encendidas) estaban intercambiados
respecto a lo que tocaba. Se corrigió intercambiando el contenido de
`indicador-entrada-via-directa.svg` e
`indicador-entrada-via-desviada.svg` (ahora "directa" = luces de
abajo encendidas, "desviada" = luces de arriba), sin tocar el texto
del contenido ni los nombres de archivo, así que no hizo falta editar
`altafulla-tamarit.md`.

---

## 2026-11-06 (3) — Simplificada la nota de las agujas de punta

**Qué se hizo:** el usuario pidió quitar el detalle "anuncio de
precaución y anuncio de parada" de la nota de las agujas de punta,
dejando solo la indicación general de que se sigue secuencia de
señales (doble anuncio de parada, generalmente).

---

## 2026-11-06 (2) — Arranca la estación de Altafulla-Tamarit: agujas de talón y de punta

**Qué se hizo:** se empezó a rellenar `altafulla-tamarit.md` (hasta
ahora "Pendiente de completar"). El usuario mandó dos fotos de un
indicador de 4 luces en cuadrícula 2×2 (dos nuevas señales: vía
directa con las dos de arriba encendidas, vía desviada con las dos de
abajo encendidas) y se crearon ambos iconos,
`indicador-entrada-via-directa.svg` e
`indicador-entrada-via-desviada.svg` (solo se usa el primero por
ahora). Contenido añadido: andén de viajeros alejado; antes, agujas de
talón con indicador de entrada a vía directa y agujas de punta, que se
pasan a 30 km/h al venir en secuencia de señales (doble anuncio de
parada: anuncio de precaución + anuncio de parada).

**Pendiente:** seguir completando Altafulla-Tamarit; queda disponible
el icono de vía desviada para cuando se dicte ese caso.

---

## 2026-11-06 (1) — Nueva señal E2 tras otra señal de 160, con icono de rebase confirmado

**Qué se hizo:** se añadió una nueva señal **E2** (distinta de la E'2
ya existente en este mismo tramo y de la E2 del tramo Vila-seca →
Tarragona) al tramo Tarragona → Altafulla-Tamarit: su baliza previa
está justo antes de llegar al segundo puente, al finalizar una curva a
derechas, y la señal está después de otra señal de velocidad máxima de
160. Como esta última es una señal de velocidad absoluta, se le dio su
propio grupo de nivel superior (nuevo **160**), con E2 anidada debajo,
siguiendo la regla ya acordada de que el nivel superior es siempre la
velocidad activa. Se preguntó por el aspecto de E2 antes de elegir
icono; el usuario confirmó que es del tipo "señal con indicación de
rebase" (se reutilizó `senal-entrada.svg`, sin crear uno nuevo).

**Pendiente:** seguir completando el tramo Tarragona-Altafulla.

---

## 2026-11-05 (noche, 25) — Corrección estructural: 54 y E'2 al nivel de las incidencias, no de la velocidad

**Qué se hizo:** el usuario aportó una captura de cómo quedaba el
formato en el tramo Vila-seca → Tarragona (956 y E'2 anidados bajo el
135) y señaló la regla exacta: cada viñeta de **nivel superior**
representa la velocidad a la que se circula en ese tramo; todo lo
demás (incidencias, señales nombradas como 54 o E'2) va **anidado**
dentro de esa velocidad, nunca como viñeta propia de nivel superior.
En `tramo-tarragona-altafulla-tamarit.md` esto no se cumplía: "54" y
"E'2" estaban al mismo nivel que "30" y "160" (con icono de velocidad)
en vez de anidados bajo ellos. Se corrigió: ahora solo **30** y
**160** son de nivel superior; "Pendiente prolongada" pasa a anidada
bajo el 30; y "54", el anuncio de velocidad 140/155 y "E'2" quedan
anidados bajo el **160**, todos al mismo nivel que "Señal permisiva".
También se eliminó la línea suelta "Cambio de rasante a izquierdas —
finaliza en el km 6,8" y se fusionó esa información dentro de la nota
del anuncio de velocidad 140/155 ("...después de un cambio de rasante
a izquierdas, en el km 6,8").

**Qué se decidió y por qué:** se preguntó primero para confirmar la
lectura exacta de la captura antes de reestructurar todo el tramo por
segunda vez, dado que la corrección anterior en esta misma sesión ya
se había quedado corta.

**Pendiente:** aplicar este mismo criterio (nivel superior = solo
velocidad) a cualquier nuevo punto que se añada en adelante.

---

## 2026-11-05 (noche, 24) — Ajustes de estructura: trinchera anidada, 54 con Señal, quitada la pantalla de proximidad

**Qué se hizo:** el usuario revisó el tramo y pidió volver a la
disciplina estructural ya establecida: "Se supera una trinchera" pasó
de ser una viñeta de nivel superior a un detalle de texto anidado
dentro del grupo del **30** (sin viñeta propia, como el resto de
detalles anidados); la señal **54** ganó una línea "Señal — permisiva"
(con el icono `senal-permisiva.svg`) siguiendo siempre el patrón
Previa → Señal, en vez de dejar la previa con el texto suelto
"de la señal intermedia permisiva número 54". A mitad de la revisión,
también pidió quitar de la previa de **E'2** la mención "con la
pantalla de proximidad de la avanzada" (texto e icono), que se había
añadido en la entrada anterior — queda solo "Previa — en el km 7."

**Qué se decidió y por qué:** ninguno de estos cambios añade hechos
nuevos, solo reordena/recorta para seguir la convención ya acordada
(grupo de velocidad > señal nombrada > Previa/Señal), así que no hacía
falta preguntar nada antes de aplicarlos.

**Pendiente:** seguir completando el tramo Tarragona-Altafulla
manteniendo esta estructura.

---

## 2026-11-05 (noche, 23) — Paneles de velocidad apilados: anuncio 140/155 y señal E'2 140/155/160

**Qué se hizo:** el usuario mandó dos fotos de referencia (círculos
apilados = anuncio, rombos apilados = señal, con valores de ejemplo
125/135/145) para un tipo de cartel con varias indicaciones de
velocidad máxima según categoría de tren. Se crearon dos iconos reales
con los valores dictados: `anuncio-velocidad-140-155.svg` (dos
círculos, al final de un cambio de rasante a izquierdas en el km 6,8,
solo 2 indicaciones, no 3 como la foto) y
`senal-velocidad-140-155-160.svg` (tres rombos, en el km 7,3 justo
antes de un puente, 3 indicaciones como la foto). Se añadió también
una nueva **E'2** (nombre reutilizado de otro punto de la línea, pero
es una señal distinta en este tramo) con su baliza previa en el km 7,
que además incorpora el icono de pantalla de proximidad ya existente.
Como estos paneles apilados son más altos que anchos, se ajustó
`ContentImage` en `DocPage.tsx` para que los iconos
`anuncio-velocidad-*`/`senal-velocidad-*` usen `h-12 w-auto` en lugar
del cuadrado fijo, evitando que los círculos/rombos apilados salgan
deformados.

**Qué se decidió y por qué:** se interpretó el círculo-apilado como
"anuncio" y el rombo-apilado como "señal" siguiendo la misma
convención ya usada para los iconos de LTV (círculo = anuncio, rombo =
señal), ya que el usuario llamó explícitamente "señal de anuncio" al
primer punto y el segundo es la indicación real en la propia señal
E'2.

**Pendiente:** seguir completando el tramo Tarragona-Altafulla.

---

## 2026-11-05 (noche, 22) — Rellenado el hueco: baliza previa de la señal 54 en el km 5,2

**Qué se hizo:** el usuario trajo el primer dato del tramo que había
quedado pendiente por el desenfoque de cámara: en el **km 5,2**, la
baliza previa de la señal intermedia permisiva número **54**. Se
sustituyó la nota de hueco por este punto real, anidado como nuevo
grupo de nivel superior **54** con su baliza previa.

**Pendiente:** falta aún la señal 54 en sí (solo se ha dictado su
baliza previa) y seguir completando el resto del tramo.

---

## 2026-11-05 (noche, 21) — Hueco marcado por cámara desenfocada en el tramo Tarragona-Altafulla

**Qué se hizo:** el usuario avisó de que, justo a continuación de la
señal permisiva, hay un tramo que no pudo ver en el vídeo porque la
cámara se desenfocó, y lo completará cuando tenga esos datos. Se
añadió una nota explícita en `tramo-tarragona-altafulla-tamarit.md`
señalando el hueco y su motivo, en vez de dejarlo implícito, para que
quede claro que no es contenido olvidado sino pendiente por falta de
datos.

**Pendiente:** completar este hueco cuando el usuario disponga de
nuevo material del tramo.

---

## 2026-11-05 (noche, 20) — Señal permisiva (icono nuevo) y velocidad máxima 160

**Qué se hizo:** el usuario mandó una foto de un semáforo de 2 luces
(roja encendida) con una placa "P" debajo y pidió quitarle el rojo
— se llama **señal permisiva**. Se creó el icono `senal-permisiva.svg`
(cabezal de 2 luces neutras, igual que el resto de señales, más la
placa blanca con la "P" en negro debajo), siguiendo la convención de
dibujar siempre las señales sin indicación fija. Se añadió al tramo
Tarragona → Altafulla-Tamarit: se supera una trinchera y, al final,
hay una señal de velocidad máxima de 160 km/h (icono nuevo
`velocidad-maxima-160.svg`, mismo patrón que 135/145) junto a la
señal permisiva.

**Pendiente:** seguir completando este tramo y el resto de la R15.

---

## 2026-11-05 (noche, 19) — Arranca el tramo Tarragona → Altafulla-Tamarit

**Qué se hizo:** se empezó a rellenar
`tramo-tarragona-altafulla-tamarit.md` (hasta ahora "Pendiente de
completar"): pendiente prolongada de 700 m que termina en las agujas
de salida; a partir de ahí, LTV-CSV a 30 km/h (reutilizando el icono
ya existente `senal-ltv-csv-30.svg`); y un indicador de posición de
agujas a vía directa, señal nueva para la que se creó el icono
`indicador-agujas-via-directa.svg` (cuadrado negro con flecha blanca
hacia arriba, según la foto de referencia del usuario).

**Pendiente:** seguir completando este tramo y el resto de la R15.

---

## 2026-11-05 (noche, 18) — Arranca la estación de viajeros de Tarragona: andén, 145 y S2/2

**Qué se hizo:** se creó el apartado `## Estación de viajeros` en
`tarragona.md`. El usuario dictó: andén de viajeros con vía general
vía 2; se estaciona a la altura de la señal de velocidad máxima de
145 del andén (icono nuevo `velocidad-maxima-145.svg`, mismo patrón
que el de 135), un poco antes de la señal de salida; la baliza previa
de la señal de salida está al comienzo del andén; la señal de salida
**S2/2** es visible desde el punto de estacionamiento y es del tipo
"círculo blanco debajo" (se reutilizó `senal-entrada.svg`, sin crear
icono nuevo). El usuario bautizó explícitamente este tipo de icono
(cabezal de 3 luces + vástago + círculo inferior) como **"señal con
indicación de rebase"** de ahora en adelante — se usó ya ese nombre en
el alt del icono para este punto.

**Qué se decidió y por qué:** no se renombró el fichero
`senal-entrada.svg` ni su aria-label interno (seguiría siendo válido
para E2, E4T, S2/2A), solo se adoptó el nuevo nombre genérico en el
texto/alt de los puntos nuevos que usan este tipo de señal — evita
romper referencias ya confirmadas y deja clara la terminología hacia
adelante.

**Pendiente:** seguir completando la estación de viajeros de
Tarragona.

---

## 2026-11-05 (noche, 17) — Corrección de nombre S2/2A y detalle de las vías que protege

**Qué se hizo:** el usuario corrigió el nombre de la señal recién
añadida: no es "S2/2ª" sino **S2/2A**. Se corrigió en las dos
menciones (grupo y detalle de la previa). Se volvió a añadir el
detalle de qué protege, esta vez con el texto correcto: protege los
cambios para ir a las vías 1, 3 o 5, o para ir a la 4 o 6, de la
estación de viajeros (el detalle anterior, más genérico, se había
quitado a petición del usuario en la entrada anterior).

**Pendiente:** seguir completando el complejo logístico y la estación
de viajeros de Tarragona.

---

## 2026-11-05 (noche, 16) — Señal S2/2ª: absoluta, aspecto de señal de entrada

**Qué se hizo:** se añadió la baliza previa y la señal S2/2ª,
anidadas bajo el grupo del 60 (sibling de E-pendiente, E4T y el
anuncio de 30), reutilizando `senal-entrada.svg` porque el usuario
confirmó que tiene el mismo aspecto (cabezal + círculo blanco debajo).
Se anotó que es absoluta y que está en el pórtico. El usuario pidió
quitar a mitad de la dictado el detalle "protege los cambios de punta
a vía 1" que se había incluido, así que se eliminó esa frase y quedó
solo "Señal — absoluta, en el pórtico."

**Pendiente:** el usuario no dio ubicación para la baliza previa de
S2/2ª; seguir completando el complejo logístico.

---

## 2026-11-05 (noche, 15) — Anuncio de LTV-CSV 30 con baliza en el complejo logístico

**Qué se hizo:** se añadió un nuevo anuncio de LTV-CSV a 30 km/h con
su baliza, anidado directamente bajo el grupo del 60 (al mismo nivel
que "E-pendiente" y "E4T"), siguiendo el mismo criterio ya usado antes
para los anuncios: van anidados bajo el grupo de la velocidad activa,
no dentro de una señal con nombre concreto. Se reutilizaron los iconos
ya existentes `anuncio-ltv-csv-30.svg` y `baliza-previa.svg`, sin crear
ninguno nuevo.

**Pendiente:** el usuario no dio ubicación para este anuncio; falta
por dictar y la señal real de LTV-CSV 30 que lo cierre más adelante.

---

## 2026-11-05 (noche, 14) — Cambio de canal y comienzo de la LTV 60 tras la E4T

**Qué se hizo:** el usuario mandó una foto de un cartel blanco tipo
"CANAL 69" (referencia de formato, no de valor) y dictó que justo al
superar la señal E4T hay un cambio de canal al **canal 61**, y además
el comienzo de la LTV de 60 km/h en ese mismo punto. Se creó un icono
nuevo, `cambio-canal-61.svg` (rectángulo blanco apaisado con borde
negro, "CANAL" y el número, replicando el formato de la foto), y se
añadieron ambos detalles anidados bajo **E4T**. Como el cartel es
apaisado (no cuadrado como el resto de iconos de señales), se ajustó
`ContentImage` en `DocPage.tsx` para que los iconos cuyo nombre
contenga "cambio-canal" usen ancho automático (`h-7 w-auto`) en lugar
del cuadrado fijo de 32×32, evitando que el texto del cartel salga
deformado.

**Qué se decidió y por qué:** se interpretó la foto de "CANAL 69" como
plantilla visual reutilizable (mismo patrón que los iconos de
velocidad o LTV, donde la imagen de referencia fija el diseño pero no
el valor numérico concreto, que se dicta aparte).

**Pendiente:** confirmar el nombre real de "E-pendiente"; seguir
completando el complejo logístico y la estación de viajeros de
Tarragona.

---

## 2026-11-05 (noche, 13) — Dos señales nuevas en el complejo logístico: nombre pendiente y E4T

**Qué se hizo:** el usuario dictó una señal (baliza previa antes de un
puente, señal en un pórtico después del puente, con la indicación
visible desde lejos) llamándola inicialmente "E4T", pero a mitad de la
conversación se dio cuenta de que ese no es su nombre real y que aún
hay que confirmarlo — y que la verdadera E4T es otra señal distinta
(baliza previa al final de los cambios de talón que vienen del
complejo logístico y que pueden llevar a vía 1 de punta; señal después
del puente elevado, con el mismo aspecto que la señal de entrada E2 —
cabezal de 3 luces + vástago + círculo inferior — y además con un
letrero luminoso). Se añadieron ambas, anidadas bajo el grupo del 60
en `tarragona.md`: la primera con el nombre provisional **"E-pendiente
(nombre por confirmar)"** y el icono genérico de señal fija
fundamental, para dejar explícito que el nombre real está por
confirmar; la segunda como **E4T**, reutilizando `senal-entrada.svg`
(sin crear icono nuevo, ya que el usuario confirmó que su aspecto es
el de la foto ya usada para esa señal) y añadiendo el detalle del
letrero luminoso.

**Qué se decidió y por qué:** se preguntó explícitamente antes de
escribir nada, al detectar que el usuario estaba mezclando dos señales
distintas bajo el mismo nombre — siguiendo la regla de no dar por
buena información ambigua. Se usó un nombre ficticio reconocible en
vez de inventar o adivinar el nombre real de la primera señal.

**Pendiente:** confirmar el nombre real de la señal "E-pendiente" y
renombrarla cuando se sepa; seguir completando el complejo logístico y
la estación de viajeros de Tarragona.

---

## 2026-11-05 (noche, 12) — Señal de LTV-CSV 60 y anuncio de SERCO al complejo logístico

**Qué se hizo:** el usuario pidió de nuevo quitar del tramo
Vila-seca → Tarragona la señal de LTV-CSV 60 (justo antes de las
agujas) y el anuncio de LTV-CSV 60 en la nave de SERCO, y ponerlos ya
en el ámbito del complejo logístico de la estación de Tarragona. Esta
vez se hizo solo ese movimiento puntual, sin añadir la nota/recordatorio
en el detalle de E2 ni crear el segundo apartado "Estación de
viajeros" (eso fue parte del cambio revertido antes por mezclar
términos). `tarragona.md` queda con un único apartado `## Complejo
logístico` con esos dos puntos; `tramo-vila-seca-tarragona.md` termina
en la señal de entrada E2.

**Pendiente:** confirmar con el usuario si procede añadir más adelante
el apartado de la estación de viajeros propiamente dicha, y seguir
completando la R15.

---

## 2026-11-05 (noche, 11) — Revertido el traslado a la estación de Tarragona

**Qué se hizo:** el usuario indicó que el cambio anterior (mover la
señal de LTV-CSV 60 y el anuncio de SERCO desde el tramo a la
estación de Tarragona, dividida en complejo logístico/estación de
viajeros) mezclaba términos, así que se revirtió por completo con
`git revert`. `tramo-vila-seca-tarragona.md` y `tarragona.md` vuelven
a quedar como estaban antes de ese cambio.

**Qué se decidió y por qué:** se comprobó que no había overrides
activos en Supabase para ninguna de las dos páginas antes de tocarlas,
y se usó `git revert` en vez de editar a mano para garantizar que el
contenido vuelve exactamente al estado previo.

**Pendiente:** aclarar con el usuario dónde debe ir realmente el
contenido de la zona de agujas/estación de Tarragona antes de volver a
intentarlo.

---

## 2026-11-05 (noche, 10) — Anuncio de otra LTV-CSV 60 en la nave de SERCO

**Qué se hizo:** el usuario dictó un anuncio de LTV-CSV a 60 km/h a la
altura de la nave de SERCO (señal en la vía de la derecha, en la
columna del pórtico). Se preguntó explícitamente si se refería a la
misma restricción que la señal de 60 recién cerrada o a una nueva más
adelante — el usuario confirmó que es el anuncio de **otra**
restricción futura, también a 60. Se añadió anidado bajo el grupo
actual del 60 (reutilizando el icono ya existente
`anuncio-ltv-csv-60.svg`), a la espera de la señal real que la cierre
más adelante.

**Qué se decidió y por qué:** se preguntó antes de asumir la relación
entre ambos puntos, siguiendo la regla de no dar información por
buena cuando hay ambigüedad real.

**Pendiente:** falta la señal real de esta segunda LTV-CSV 60 (aún no
dictada) y seguir completando el tramo hacia Tarragona.

---

## 2026-11-05 (noche, 9) — Señal de LTV-CSV 60: cierra el grupo del 135, quitado detalle de E2

**Qué se hizo:** se quitó de la señal de entrada E2 el detalle "pantalla
eléctrica, situada debajo del semáforo" (el usuario pidió eliminar esa
parte, quedando solo "tiene pantalla eléctrica"). Se añadió, como
nuevo punto de nivel superior, la señal de LTV-CSV a 60 km/h —
después de pasar el puente, justo antes de las agujas — cerrando el
grupo del 135 igual que las demás señales absolutas. Se creó el icono
`senal-ltv-csv-60.svg` (mismo patrón que `senal-ltv-csv-30.svg`: rombo
amarillo + rectángulo naranja de CSV, con el número 60).

**Qué se decidió y por qué:** se colocó como punto de nivel superior
(no anidado bajo el 135/E2) siguiendo el mismo criterio ya establecido
de que las señales absolutas de velocidad cierran el grupo anterior,
igual que hizo la señal de LTV 110.

**Pendiente:** seguir dictando el tramo a partir de aquí (zona de
agujas en adelante) y el resto de estaciones/tramos de la R15.

---

## 2026-11-05 (noche, 8) — Recordatorio de la LTV-CSV 60 pendiente en el 135

**Qué se hizo:** a petición del usuario, se amplió la nota del último
grupo del 135 (fin de la LTV de 110) para recordar que, aunque se
vuelve a velocidad máxima de 135, hay que circular en condiciones de
poder cumplir la siguiente LTV-CSV de 60 ya anunciada (anunciada antes
en el grupo del 110, aún no alcanzada).

**Pendiente:** seguir dictando el resto del tramo Tarragona en
adelante.

---

## 2026-11-05 (noche, 7) — Señal de entrada E2, nuevo icono distinto de la fundamental

**Qué se hizo:** el usuario dictó la señal de entrada E2: aspecto de
cabezal de 3 luces con una baliza/pantalla por debajo en un vástago
curvo (foto de referencia aportada), pantalla eléctrica situada debajo
del semáforo, pantalla de posición de agujas justo delante de la
señal, y la previa a la altura del bloque de edificios (nave aislada)
a mano izquierda. Se creó un icono nuevo, `senal-entrada.svg`,
visualmente distinto de `senal-fija-fundamental.svg` (añade el
vástago curvo y el círculo inferior), manteniendo la misma paleta
neutra/apagada ya que la indicación real nunca es fija. Se añadió como
un segundo nivel ("E2") dentro del tercer grupo del 135, con tres
puntos de detalle: Previa, pantalla de posición de agujas (sin icono
propio, solo texto, a petición del usuario — "no tengo el logo
apropiado") y Señal.

**Qué se decidió y por qué:** se verificó primero el icono solo en un
harness HTML (32px y 80px) antes de insertarlo en el contenido real,
siguiendo la disciplina habitual de comprobar visualmente cada icono
nuevo con Playwright antes de darlo por bueno.

**Pendiente:** seguir dictando el resto del tramo Tarragona en
adelante; completar el resto de estaciones/tramos de la R15, aún
pendientes de contenido real.

---

## 2026-11-05 (noche, 6) — Fin de la LTV 110: vuelta a 135, cierra el grupo

**Qué se hizo:** el usuario dictó el fin de la LTV de 110 (justo
después de reconocer el anuncio de 60) y la vuelta a la velocidad
máxima de 135. Se añadió como un tercer punto de nivel superior en
`tramo-vila-seca-tarragona.md`, reutilizando el icono ya existente
`velocidad-maxima-135.svg` (sin crear uno nuevo), cerrando el grupo del
110 igual que el 110 cerró el del 135 anterior.

**Pendiente:** seguir dictando dentro de este nuevo grupo del 135.

---

## 2026-11-05 (noche, 5) — Anuncio de LTV-CSV 60 con baliza, dentro del 110

**Qué se hizo:** el usuario dictó "Anuncio de LTV CSV y Baliza. Justo al
superar el tercer puente" sin dar el valor de velocidad — se le
preguntó antes de crear nada y confirmó **60 km/h**. Se creó
`anuncio-ltv-csv-60.svg` y se añadió el punto anidado dentro del grupo
del 110 (no es una señal absoluta nueva, así que no cierra el grupo).
Se reutilizó el icono de baliza existente (la "B" ya genérica, no solo
para "previa") para marcar la baliza de este anuncio.

**Qué se decidió y por qué:** no se asumió el valor de velocidad aunque
un punto parecido de la R14 (descartada) usara 60 — se preguntó
explícitamente para no dar por buena información no confirmada.

**Pendiente:** seguir dictando dentro del 110.

---

## 2026-11-05 (noche, 4) — Señal de LTV 110: cierra el grupo del 135

**Qué se hizo:** el usuario dictó la señal de LTV (rombo, no anuncio)
a 110 km/h, justo antes del segundo puente, y aclaró explícitamente
cómo colocarla: **al mismo nivel que 135**, no anidada dentro — porque
esta señal marca el final de la velocidad 135 y el inicio de la 110;
todo lo que venga a partir de ahora queda anidado dentro del 110. Se
creó `senal-ltv-110.svg` (rombo amarillo) y se añadió el punto en
`tramo-vila-seca-tarragona.md` como hermano de 135, cerrando su grupo.
Se verificó en el navegador que queda fuera de la línea vertical de
135/956/E'2.

**Qué se decidió y por qué:** esto confirma en la práctica la regla ya
acordada ("una velocidad absoluta agrupa todo hasta la siguiente
velocidad absoluta") — el usuario la aplicó él mismo correctamente al
dictar, señal de que el formato ya se entiende bien de cara a seguir
dictando el resto de la línea.

**Pendiente:** seguir dictando dentro del 110.

---

## 2026-11-05 (noche, 3) — E'2 dividida en tres indicaciones

**Qué se hizo:** el usuario vio que la "Previa" de E'2 mezclaba
demasiado detalle (ubicación + proximidad + anuncio de LTV en un solo
punto) y pidió dividirla en tres indicaciones nidadas: **Previa** (solo
ubicación), **Proximidad** (icono de proximidad + icono de anuncio LTV
+ detalle), y **Señal** (ya existía). Se separó en
`tramo-vila-seca-tarragona.md`.

**Pendiente:** seguir dictando la R15.

---

## 2026-11-05 (noche, 2) — Avanzada renombrada a E'2, baliza con "B"

**Qué se hizo:** tres ajustes sobre el punto anterior: (1) la "B" de
`baliza-previa.svg` sustituye a la "P" que tenía; (2) la cabecera
"Avanzada (próxima)" pasa a ser directamente **E'2** (el número real de
la señal, igual que se hizo con 956); (3) se añadió el detalle de la
propia señal (no solo su previa): está poco después de pasar el puente,
es absoluta y tiene pantalla eléctrica — con el icono de señal fija
fundamental, como segunda indicación nidada bajo E'2 (previa primero,
señal después, mismo patrón que 956).

**Pendiente:** seguir dictando la R15.

---

## 2026-11-05 (noche) — Iconos de LTV/CSV y proximidad a la avanzada

**Qué se hizo:** el usuario pasó 5 fotos de señales reales para que se
crearan como iconos: la **señal de proximidad a la avanzada** (poste
con panel de rayas diagonales), el **anuncio de LTV** (círculo
amarillo con el número) y el **anuncio de LTV-CSV** (círculo amarillo +
rectángulo naranja), y la **señal de LTV** y **señal de LTV-CSV**
(mismo esquema en rombo en vez de círculo — rombo = señal fija del
punto, círculo = anuncio previo). Se crearon como SVG en
`public/content-images/infraestructura/senales/`, con un patrón
reutilizable para generar rápido otros valores de velocidad. Se
añadió el punto de la **baliza previa de la avanzada** (antes de un
depósito de agua y del puente de la autovía) y el anuncio de LTV a 110
en la señal de proximidad, anidado bajo el 135 junto a la señal 956
existente, en `tramo-vila-seca-tarragona.md` (R15).

**Qué se decidió y por qué:** al dictar el punto, el usuario dijo
primero "anuncio de CSV a 110" y lo corrigió enseguida a "anuncio de
LTV" (sin CSV) — se generó primero el icono CSV-110 por el enunciado
inicial, y al corregirse se generó el icono LTV-110 (sin rectángulo
naranja) y se borró el CSV-110 que no llegó a usarse, para no dejar un
archivo suelto sin referencia.

**Pendiente:** seguir dictando la R15; generar más iconos de
velocidad según aparezcan valores nuevos.

---

## 2026-11-05 (tarde) — Icono de previa más pequeño y dos detalles nuevos

**Qué se hizo:** el usuario pidió que el icono de la baliza previa fuera
algo más pequeño que el del semáforo (antes ambos medían igual), y
añadió dos detalles al ejemplo de la señal 956: la previa está "en
recta", y la señal "tiene pantalla eléctrica". Se hizo que `ContentImage`
(`DocPage.tsx`) reconozca específicamente `baliza-previa.svg` y la
renderice a 24px en vez de los 32px del resto de iconos de señal.

**Pendiente:** seguir dictando la R15.

---

## 2026-11-05 — Listas anidadas con línea de conexión vertical

**Qué se hizo:** el usuario pidió un cambio estructural: que una
velocidad absoluta (p. ej. "135") agrupe visualmente, con una línea
vertical, todo lo que ocurre mientras sigue vigente — señales
intermedias y sus indicaciones — hasta que aparece la siguiente
velocidad absoluta. Se confirmó el diseño exacto con un boceto en texto
antes de tocar nada. Se implementó con **listas Markdown anidadas** (sin
motor gráfico nuevo): un nuevo estilo en `index.css`
(`.prose-content li > ul`) añade un borde izquierdo de color de acento
a cualquier lista anidada dentro de otra, dando el efecto de línea de
conexión. Se reestructuró el ejemplo ya escrito (135 → 956) a tres
niveles: velocidad (nivel 1) → señal 956 (nivel 2) → sus dos
indicaciones, previa y señal (nivel 3).

**Qué se decidió y por qué:** en vez de un motor de dibujo a medida
(descartado antes por el coste), se reutilizó algo que Markdown ya hace
bien — listas anidadas — y se le añadió solo una línea de CSS para el
efecto visual. Se verificó primero el diseño exacto con el usuario
mediante un boceto de texto (evitando repetir el error de construir
algo y que no gustara, como pasó con la R14).

**Pendiente:** aplicar esta misma estructura de anidado al resto de la
R15 según se vaya dictando.

---

## 2026-11-03 (noche, 5) — Ajuste de iconos: tamaño y "P" de previa en ámbar

**Qué se hizo:** el usuario pidió dos ajustes sobre lo anterior: (1) el
icono de la señal fija fundamental, más grande, para que se aprecie que
tiene pantalla digital — se subió el tamaño de todos los iconos de
`/senales/` de 24px a 32px (`ContentImage` en `DocPage.tsx`); (2) el
icono de la baliza previa, más vistoso, porque es una información tan
importante como la señal misma — se cambió de azul a **ámbar**
(`#f59e0b`, el mismo color de acento que ya usa el resto de la app) con
la "P" más grande. Además, al tratarse de la misma señal (956), se
fusionaron los dos puntos en uno solo: primero el detalle de la previa,
después el de la señal, en vez de dos viñetas separadas.

**Qué se decidió y por qué:** se reutilizó el color de acento ya
existente en la app (`rail-accent`) para la "P", en vez de inventar un
color nuevo, para que destaque y a la vez quede integrado visualmente.
Probado en el navegador antes de subir: ya se distingue bien la pantalla
del semáforo y la "P" ámbar llama la atención como se pedía.

**Pendiente:** seguir dictando la R15.

---

## 2026-11-03 (noche, 4) — Iconos de señal fija fundamental y baliza previa

**Qué se hizo:** el usuario pidió dos iconos nuevos: la **señal fija
fundamental** (lo que coloquialmente sería un semáforo, pero no se
llama así en el ámbito ferroviario) **en blanco**, sin ninguna
indicación encendida ni número en la pantalla — porque lo que indica
depende de la secuencia de señales en cada momento, no es algo fijo
que se pueda dibujar de antemano; y un icono aparte para marcar,
dentro del texto, cuándo se está hablando de la **baliza previa** de
una señal (tan importante como la señal misma en este tipo de
señales). Se crearon
`senal-fija-fundamental.svg` (cabezal con 3 luces apagadas y pantalla
digital en blanco) y `baliza-previa.svg` (una "P" en una placa azul).
Se usaron de inmediato para documentar la **señal 956** (Intermedia
Absoluta) y su baliza previa (a la altura del comienzo de la nave con
contrachapado azul) en el tramo Vila-seca → Tarragona de la R15.

**Qué se decidió y por qué:** se probaron los dos iconos a tamaño
pequeño (24px) antes de usarlos, para confirmar que se distinguen bien
entre sí y del resto de iconos ya existentes (los rombos de velocidad).

**Pendiente:** seguir dictando la R15; crear iconos de velocidad para
otros valores (110, 60, 30) en cuanto hagan falta.

---

## 2026-11-03 (noche, 3) — Icono de señal de velocidad y R15 invertida al sentido correcto

**Qué se hizo:** el usuario pidió dibujar la señal real de "velocidad
máxima" de vía (rombo blanco con el número dentro) para el valor 135, a
partir de una foto de la señal oficial. Se creó
`public/content-images/infraestructura/senales/velocidad-maxima-135.svg`
(rombo blanco, borde y texto negros, igual que la señal real — pensado
para poder añadir otros valores igual en el futuro). Antes de guardar el
primer punto real se detectó que el esqueleto de la R15 estaba montado
en sentido Barcelona → Riba-roja, pero el usuario iba a dictar en
sentido Riba-roja → Barcelona (como ya hizo con la R14) — se preguntó y
se confirmó, y se **regeneró el esqueleto completo de la R15 invertido**
(nadie había escrito contenido real todavía, así que no se perdió
nada). Se guardó el primer punto real en el formato corto acordado, en
el tramo Vila-seca → Tarragona: *"135 — al salir del apeadero de
Vila-seca."*

**Qué se decidió y por qué:** se probó en el navegador antes de dar
nada por bueno: el icono se ve bien incluso en 24px, y el formato corto
(icono + número en negrita + nota breve, una línea) cabe de un vistazo
dentro de la tarjeta desplegable, resolviendo la queja del usuario sobre
la R14 (demasiado texto).

**Pendiente:** seguir dictando la R15 en sentido Riba-roja → Barcelona
con el formato corto; crear nuevos iconos de velocidad (110, 60, 30...)
según vayan apareciendo.

---

## 2026-11-03 (noche, 2) — R15 recortada hasta Riba-roja d'Ebre

**Qué se hizo:** el usuario confirmó que su habilitación llega solo
hasta Riba-roja d'Ebre, así que se quitaron la última estación
(Faió-La Pobla de Massaluca) y el tramo que la conecta con Riba-roja
d'Ebre. Se actualizó el título y el resumen de `linea-r15.md` para
reflejar el nuevo final, dejando una nota de que la línea real sigue
más allá por si hace falta retomarlo.

De paso, el usuario reportó "error al cargar la aplicación"; se
comprobó la web en producción con una sesión de navegador nueva (sin
caché) y cargaba perfectamente, sin errores — se confirmó que era,
otra vez, el Service Worker sirviendo una versión antigua en el
navegador del usuario, no un fallo real del código.

**Pendiente:** dictar los puntos singulares reales de la R15 con el
formato corto acordado.

---

## 2026-11-03 (noche) — Esqueleto de la línea R15 (21 estaciones)

**Qué se hizo:** se confirmó con el usuario el nuevo formato corto para
los puntos singulares (señal/elemento — anotación breve, una línea cada
uno, en vez de las secciones largas de la R14) y se montó el esqueleto
completo de la **R15**, usando el mapa oficial completo que pasó el
usuario (Barcelona-Estació de França hasta Faió-La Pobla de Massaluca):
21 estaciones y 20 tramos. Cuatro estaciones (Les Borges del Camp,
Riudecanyes-Botarell, Duesaigües-l'Argentera y Pradell) se marcaron en
su resumen como parada solo de algunos trenes de la R15, no de todos
— se distinguen en el mapa por el círculo hueco en vez de relleno.

**Qué se decidió y por qué:** la primera pregunta sobre qué estaciones
tenía la R15 se contestó con "otra opción" sin texto (fallo al
capturar la respuesta), así que se le pidió directamente el mapa
completo en vez de asumir nada — con él se vio que la R15 es mucho más
larga de lo esperado (llega hasta cerca de Zaragoza), no solo hasta
Reus.

**Pendiente:** acordar el formato corto en la práctica (aún no se ha
escrito ningún punto singular real con él) y que el usuario empiece a
dictar la R15, previsiblemente desde donde la dejó con la R14 (tramo
Vila-seca → Tarragona) pero ahora en el formato breve.

---

## 2026-11-03 (tarde) — Se descarta la R14; formato demasiado largo

**Qué se hizo:** el usuario vio la R14 ya con contenido real en la app y
no le convenció el formato: demasiado texto por punto singular. Pidió
borrar toda la R14 (estaciones, tramos y el documento padre) y empezar
de nuevo con la **R15**, con un formato mucho más corto — la señal y una
pequeña anotación, en vez de párrafos largos. Se borraron los 18
archivos de `content/infraestructura/linea-r14*` y se comprobó que
ningún otro archivo del proyecto los referenciaba (glosario, otras
líneas) antes de eliminarlos.

**Qué se decidió y por qué:** el contenido en sí no estaba mal (recogía
fielmente lo dictado y lo confirmado por el usuario), pero el formato
elegido — un apartado "## Título" largo con varias viñetas de prosa por
punto singular — resultó poco práctico para consulta rápida en cabina.
Se descarta ese formato para las líneas siguientes.

**Pendiente:** acordar con el usuario el formato corto antes de empezar
la R15 (algo tipo "señal — anotación breve" en vez de secciones
largas), y montar el esqueleto de la R15 con sus estaciones reales.

---

## 2026-11-03 — Línea R14 creada, tramo Vila-seca → Tarragona completo

**Qué se hizo:** el usuario quiso documentar la **línea R14** (hasta
ahora solo existía la R17), empezando por Vila-seca en sentido hacia
Barcelona, a partir de un vídeo que estaba revisando. Se confirmó con
una captura del mapa oficial de Rodalies que la R14 es una línea
distinta a la R17 (no para en Vilanova i la Geltrú, sí llega hasta
Reus) y se creó `content/infraestructura/linea-r14.md` con el mismo
layout "línea" que la R17: 9 estaciones (Reus → Vila-seca → Tarragona
→ Altafulla-Tamarit → Torredembarra → Sant Vicenç de Calders →
Barcelona-Sants → Barcelona-Passeig de Gràcia → Barcelona-Estació de
França) y sus 8 tramos.

Se rellenó **Vila-seca** (es apeadero, sin señal ni agujas de salida,
fuera de la bifurcación) y el **tramo Vila-seca → Tarragona** completo
(señal de 135 al salir de la curva, señal 956 intermedia absoluta con
su previa junto a una nave con contrachapado azul, baliza previa de la
avanzada junto a un depósito de agua, señal avanzada E'2, dos puentes
con 110 y LTV de 60, fin de la CSV de 110 con el matiz de que el 135
que se ve no es de uso libre porque ya se inicia la curva de frenado de
la LTV 60). También se rellenó la **entrada a Tarragona** (señales E2,
E4, E4T y S2/2ª, dos LTV sucesivas de 60 y 30, cambio de canal al 61, y
un aviso de seguridad destacado: la señal S2/2ª no tiene baliza previa,
con un consejo explícito de qué hacer si se circula en anuncio de
parada).

**Qué se decidió y por qué:** el usuario fue dictando sobre la marcha,
en mensajes cortos, mientras veía el vídeo — se fue guardando cada
punto singular tal cual llegaba. Al final mandó dos resúmenes escritos
más completos y ordenados del mismo tramo; el primero coincidía con lo
ya guardado, así que no hizo falta cambiar nada; el segundo añadía
contenido nuevo (la entrada a Tarragona) que no se había dictado antes
en los mensajes cortos. Se sustituyó el contenido del tramo por la
versión del resumen (más completa y mejor ordenada que la dictada punto
a punto) y se añadió la entrada a Tarragona como contenido nuevo en la
ficha de esa estación.

**Problemas y cómo se resolvieron:** antes de sustituir el tramo por el
resumen, se le preguntó explícitamente al usuario si los puntos que
había dictado al final (bloque de edificios, agujas de talón, "pasando
los cambios") seguían siendo válidos o quedaban sustituidos — resultó
que sí seguían siendo válidos, solo que pertenecían a la *entrada a
Tarragona*, no al tramo, y llegaron mejor explicados en el resumen. Se
evitó así mezclar o perder esos puntos por asumir que el resumen los
sustituía sin más.

**Pendiente:** seguir completando la R14 estación por estación según el
usuario vaya revisando el vídeo. Confirmar los puntos marcados "a
confirmar" (LTV a la salida de Vila-seca, si la señal 956 es preanuncio
de parada en secuencia con la avanzada).

---

## 2026-10-25 (noche, 4) — Resumen comparativo: tercera tanda (449)

**Qué se hizo:** al revisar la columna de la 449 en el mismo PDF
comparativo, se encontró que el contenido ya existente de esta serie
(de sesiones anteriores) es mucho más detallado que lo que aporta este
documento en casi todos los apartados — así que solo se añadió una cosa
con valor real: el orden exacto de la secuencia para activar el SD en
simple (1. conexión de batería sin habilitar cabina, 2. seccionar SD,
3. subir el pantógrafo del semitrén útil a mano, 4. habilitar cabina),
incorporado dentro de la avería "Seccionamiento de mitad del tren (SD)"
en `averias.md`.

**Qué se decidió y por qué:** no se hizo una pasada completa como con
la 448 y la 470 porque no había huecos reales que llenar — el contenido
existente de la 449 es más completo que el del PDF en casi todo. Antes
de seguir con más detalle de la 449, se le preguntará al usuario si
quiere una revisión más exhaustiva o si con esto basta.

**Pendiente:** confirmar con el usuario si quiere profundizar más en la
449 con este documento, y hacer Megafonía (448 y 470) al final, como
pidió.

---

## 2026-10-25 (noche, 3) — Resumen comparativo: segunda tanda (470)

**Qué se hizo:** siguiendo con el PDF comparativo 447/448/449/470 (el
usuario pidió dejar Megafonía para el final), se pasó a la 470. A
diferencia de la 448, la mayor parte de este documento para la 470 ya
coincidía con lo que se había sacado de su chuleta oficial — sirvió
sobre todo para confirmar, no para añadir. Se detectaron tres
averías genuinamente nuevas, no cubiertas todavía: "No hay tracción"
(sin GMA — ese síntoma sí es de la 470, a diferencia de la 448),
"Lazo de freno no se establece" (todo el árbol de diagnóstico de la
pinza R5, con/sin liberar freno) y "Avería en el circuito de puertas"
(con los códigos exactos LPA/ZL/BP y el procedimiento COM V 168/19 con
el temporizador de 15 minutos del by-pass). Se añadieron a
`averias.md`, y se enlazaron los códigos LPA/ZL/BP en
`circuito-lazo-puertas.md`, donde antes solo se describían como
"piloto/zumbador" sin su nombre exacto. También se añadió el mismo
procedimiento de localización de derivación en composición
(seccionar 1-2, luego 3-4, CCOS1) que se incorporó para la 448, al
aparecer también para la 470 en el documento.

**Qué se decidió y por qué:** al ser prácticamente idéntico a la
chuleta ya incorporada, se pudo trabajar con más confianza que con la
448 — las pocas novedades se cruzaron contra terminología ya conocida
de la 470 (LPA/ZL encaja con el "piloto/zumbador" ya descrito; SLXR/TR1
y PMN/KD/RD ya aparecían en el apartado de tracción de la 448 y son
coherentes) antes de escribirlas.

**Pendiente:** la 449 con este mismo documento, y Megafonía (448 y 470)
al final, como pidió el usuario.

---

## 2026-10-25 (noche, 2) — Confirmado: Tracción de la 448 no lleva GMA

**Qué se hizo:** el usuario mandó una captura real de la tabla
"Tracción" del PDF comparativo, con flechas marcando el orden de
lectura de cada columna. Confirma que la columna de la 448 no menciona
GMA ni autotransformador en ningún punto — esa parte es solo de la 470.
La columna real de la 448 es: causas (falta de tensión en línea,
puertas cerradas pero con fallo o sin final de carrera, convertidor no
produce — contactor MGR no cierra —, relé de patinaje SLXR/TR1, mala
posición de árboles de levas) y acciones (relé de lazo de puertas,
ventiladores RBMK1/RBMK2 con su sistema de rearme, PMN del BT Cm y
posición de árboles KD en FF / RD en P1). Se añadió como "No hay
tracción" en `averias.md`.

**Qué se decidió y por qué:** solo se escribió una vez confirmado el
contenido exacto por el usuario con una captura real de la tabla, no
por la reconstrucción indirecta de la sesión anterior — aunque esa
reconstrucción resultó ser correcta, el proceso de pedir confirmación
antes de escribir fue el camino correcto dado lo poco fiable que es el
texto plano extraído de esta tabla en concreto.

**Pendiente:** seguir con Puertas y estribos y Megafonía de la 448
(pidiendo capturas si el texto vuelve a ser ambiguo), y después 470 y
449.

---

## 2026-10-25 (noche) — Verificación del apartado Tracción y nomenclatura de puertas

**Qué se hizo:** el usuario confirmó cómo está estructurado el PDF
comparativo (una fila con las 4 series, columna de cada una debajo) y
pidió revisar de nuevo el apartado "Tracción", sin añadir nada con
dudas. Al releerlo con esa estructura en mente, aparecen dos bloques casi
idénticos de "NO HAY TRACCIÓN / ACCIONES": uno menciona GMA y
autotransformador (no son de la 448), el otro menciona **RBMK1 y
RBMK2** (ventiladores de resistencias), término ya confirmado como de la
448 en `cabina-armarios.md`. Se le devolvió la pregunta al usuario
pidiendo que confirme en su copia del PDF qué pone exactamente en la
columna de la 448 de ese apartado, en vez de decidirlo por contraste
indirecto. No se ha escrito nada de Tracción todavía.

Sobre la discrepancia de nomenclatura de puertas (LP111/T12 ya escrito
frente a 112/218/215/1C104/1C105/LPA/ZL del PDF nuevo), el usuario pidió
dejarla como punto a contrastar — se añadió a
`puntos-a-contrastar.md` (448) sin decidir cuál es la correcta.

**Pendiente:** que el usuario confirme el contenido real de la columna
448 en "Tracción" para poder incorporarlo. Seguir con Puertas y
estribos, Lazo de freno y Megafonía de la 448 (con más cuidado dado lo
anterior), y después 470 y 449.

---

## 2026-10-25 (tarde) — Resumen comparativo 447/448/449/470: primera tanda (448)

**Qué se hizo:** el usuario pegó un PDF distinto a las chuletas: un
resumen comparativo con las cuatro series (447, 448, 449, 470) en
columnas lado a lado, por procedimiento (encendido, apagado, averías de
puertas, batería, disyuntor, convertidores, lazo de freno, tracción,
megafonía...). Se decidió con el usuario no crear una página
"comparativa" nueva, sino repartir cada fila a la página de averías de
su propia serie — es más rápido de consultar en caso de avería real
(ya sabes qué serie llevas). Se empezó por la 448 (su habilitación),
dejando 470 y 449 para después, y sin crear la 447 (no existe esa
sección todavía).

De esta primera pasada se añadió a `averias.md`: un procedimiento
detallado para localizar qué grupo de motores tiene una derivación
(seccionar 1-2, probar, seccionar 3-4, desconectar CCOS1 — con el aviso
de cerrar el disyuntor antes), y una avería nueva del convertidor
estático (MGCN/MCN1/MGN2/MGSKN2, LVR/LVXR). A `equipo-electrico.md` se
añadió que la climatización son tres equipos independientes (armarios
Stone).

**Qué se decidió y por qué:** el texto extraído del PDF mezcla las
columnas de las cuatro series de forma poco fiable (la tabla original
tiene un diseño complejo que el extractor de texto no respeta). Antes
de escribir nada se contrastó cada bloque candidato contra contenido ya
confirmado de la 448 (coincidencias de términos como "telemando de
batería", "BT Rc" del convertidor, "serie alta" en el relé 1C104/1C105)
para darle o no por bueno. Donde la comprobación cruzada funcionó, se
incorporó. Donde no — la sección de Tracción menciona GMA y
autotransformador, que la 448 no tiene, así que ese bloque no se puede
atribuir con seguridad a la 448 — se dejó fuera y pendiente de
preguntar al usuario, en vez de arriesgarse a escribir un procedimiento
de seguridad en la página equivocada.

**Problemas y cómo se resolvieron:** la sección de puertas/estribos usa
terminología (interruptor de palanca 112, magnetotérmico 218/215, LPA,
ZL) que no coincide con lo que ya había en `puertas-alarma.md` (LP111,
lámpara T12) — no se tocó esa página; queda como punto a contrastar con
el usuario en vez de decidir cuál es la correcta.

**Pendiente:** preguntar al usuario sobre el bloque de Tracción (parece
no ser de la 448) y la posible discrepancia de nombres en
puertas/estribos, antes de seguir. Completar Puertas y estribos, Lazo de
freno y Megafonía de la 448 con ese PDF una vez aclarado. Después, 470 y
449.

---

## 2026-10-25 — Iconos de señales y decisión de no usar vectores/bifurcaciones

**Qué se hizo:** el usuario preguntó por añadir vía general/desviada,
señales luminosas, limitadoras de velocidad y la lógica de balizas ASFA
(que cambia según si la señal da preanuncio o anuncio de parada),
sugiriendo líneas que se bifurcan para representarlo visualmente. Se
evaluó el coste de un diagrama de vías bifurcadas (modelo de datos en
árbol/grafo en vez de lista plana, motor de dibujo SVG a medida,
problemas de legibilidad en pantalla de móvil, coste añadido por cada
dato nuevo) y se recomendó en su lugar texto estructurado (tablas
"Aspecto → Indicación → Control de la baliza siguiente" dentro de cada
punto singular), reutilizando el sistema de tablas que ya funciona. El
usuario lo aceptó.

A continuación pidió dibujos de señales. Se acordó un set de iconos
pequeños y reutilizables (uno por aspecto) en vez de un dibujo de una
señal concreta. Se crearon 5 iconos SVG conceptuales (círculo de color,
con un anillo discontinuo para distinguir "intermitente" de "fijo") en
`public/content-images/infraestructura/senales/`: rojo fijo, amarillo
fijo, amarillo intermitente, verde fijo, verde intermitente — el
repertorio clásico ASFA, marcado explícitamente como punto de partida a
confirmar. Se creó `content/infraestructura/senales-aspectos.md` como
leyenda reutilizable, con una tabla de ejemplo.

**Qué se decidió y por qué:** se buscó en internet cómo funciona la
salida de la Estación de Francia (vía general/desviada, señalización) a
petición del usuario; no hay nada público sobre esquemas de señales o
enclavamientos de una estación concreta (solo lo tiene la documentación
interna de Adif/Renfe o los apuntes de clase del usuario), así que se
descartó la búsqueda como fuente para este tipo de dato y se dejó claro
que ese contenido tiene que venir del usuario.

**Problemas y cómo se resolvieron:** los iconos, al insertarse dentro de
una tabla, se veían con el marco y margen grande pensado para fotos
normales. Se extendió `ContentImage` (`DocPage.tsx`) para detectar rutas
bajo `/senales/` o `/iconos/` y renderizarlas como icono pequeño en
línea (sin marco, 24×24, alineado con el texto), dejando el estilo de
foto normal para el resto de imágenes. Probado en el navegador: los
iconos se ven correctamente dentro de la tabla de la página de leyenda.

**Pendiente:** el usuario tiene que confirmar o corregir el repertorio
de aspectos (¿su línea usa estos cinco, o hay más/menos?), y dictar los
puntos singulares reales de la primera estación (Barcelona-Estació de
França) a partir de sus propios apuntes de clase.

---

## 2026-10-24 — Nuevo layout "línea" con estaciones y tramos desplegables

**Qué se hizo:** el usuario pidió una forma de consultar las líneas de
infraestructura (empezando por la R17) parecida a la app de Rodalies: una
lista de estaciones donde cada una se puede desplegar para ver sus puntos
singulares, y además un punto intermedio entre cada dos estaciones para
los puntos singulares que están en la vía pero no en ninguna estación. Se
implementó como un modo de página nuevo: si el frontmatter de un doc
tiene `meta.layout: "linea"`, sus hijos (detectados igual que siempre,
por carpeta) se muestran como una lista de `<details>`/`<summary>`
desplegables en la misma página, en vez de como tarjetas que navegan a
otra — un punto grande para estación, uno pequeño en cursiva para tramo
(distinguidos por `meta.tipo: "estacion" | "tramo"`). Se creó
`content/infraestructura/linea-r17.md` y 19 páginas hijas (10 estaciones
+ 9 tramos) a partir de las estaciones visibles en una captura de la app
de Rodalies que el usuario adjuntó, todas con el cuerpo vacío
("Pendiente de completar") a la espera de que el usuario vaya dictando
los puntos singulares de cada una.

**Qué se decidió y por qué:** se preguntó antes de construir nada: (1) si
quería la línea gráfica tipo mapa de metro de la captura (más fiel, más
trabajo) o una lista desplegable simple con la misma interacción —
eligió la lista simple; (2) si aplicar esto solo a la R17 o también
reestructurar Tarragona/R16 — eligió solo la R17 por ahora. La lista de
estaciones se tomó de la captura tal cual, marcada explícitamente como
provisional porque la imagen se corta en L'Ametlla de Mar y faltan las
paradas hasta Tortosa.

**Problemas y cómo se resolvieron:** al probarlo en el navegador se vio
que la ficha técnica mostraba un campo "Layout: linea" sin sentido para
el lector (es una marca interna, no un dato del tren) — se excluyeron
`layout` y `tipo` de la tabla de meta que se muestra en pantalla
(`metaEntries` en `DocPage.tsx`), dejando esos dos campos solo para uso
interno del layout.

**Pendiente:** el usuario tiene que ir dictando, estación por estación y
tramo por tramo, los puntos singulares reales de la R17 — ahora mismo
todas las fichas están vacías. Completar la lista de estaciones desde
L'Ametlla de Mar hasta Tortosa.

---

## 2026-10-22 (tarde) — Explicación del MGL y la tubería G-5

**Qué se hizo:** el usuario pidió explicar qué hacen la tubería G-5 y el
contactor MGL, a partir de un texto redactado con ayuda de IA. Se añadió
en `llaves-neumaticas.md` (470), junto a la definición de G-5 que ya
existía, una explicación resumida: el MGL da paso a los 3.000 V hacia el
GMA, y necesita aire para cerrarse (un pistón neumático vence los
muelles internos); sin aire en la G-5, el MGL se abre por sí solo y
corta la alta tensión — es una medida de seguridad, no solo un fallo.

**Qué se decidió y por qué:** el usuario pidió explícitamente no pegar el
texto tal cual, sino resumirlo y dejarlo claro — se reescribió en un
párrafo corto en vez de incorporar el texto original completo.

**Pendiente:** ninguno nuevo.

---

## 2026-10-22 — Chuleta oficial de la 470: contenido completo y correcciones

**Qué se hizo:** el usuario pegó la "Chuleta serie 470" completa (documento
oficial del Dpto. de Formación de Tarragona, 38 páginas), igual que se hizo
en su día con la Chuleta 448. Se usó para: (1) resolver casi todos los
puntos de `puntos-a-contrastar.md` (470) que llevaban abiertos desde
octubre — ver detalle abajo; (2) corregir errores reales en el contenido
ya existente; (3) crear contenido nuevo que no existía: `averias.md`,
`freno.md`, `procedimientos.md` (puesta en servicio, cambio de cabina con
regla PAL, puesta fuera de servicio, desacople, remolques con tabla de
códigos A/B/F/K/R/T/V, puesta a tierra — se fusionó aquí la antigua
`puesta-a-tierra.md`, que se borró), `restricciones.md`,
`circuito-lazo-puertas.md`, `sistema-iris.md` y
`caracteristicas-generales.md` (no existía para la 470). El número de
documentos indexados pasó de 47 a 53.

**Correcciones de errores reales** (no solo huecos, sino datos
incorrectos que ya estaban escritos):
- `llaves-neumaticas.md` decía que la TDP se aislaba con **P21** y la TFA
  con la llave de la "TFG"; la chuleta confirma que la TDP es **B-21** y
  la TFA es **P-13** — "P21" resultó ser el nombre de una muesca del
  combinador de tracción, no una llave neumática.
- `equipo-coches.md` situaba el **convertidor estático en el Rc**; la
  chuleta lo sitúa en el **Ri**. Se reescribió la página distinguiendo
  bien qué lleva cada coche (Cm / Ri / Rc).
- `traccion-arboles-levas.md` situaba el cofre de control/relés en el
  **lado derecho**; la chuleta dice **lado izquierdo**. También se quitó
  la cifra de 3.000 V en los motores de tracción (la chuleta solo da
  1.500 Vcc) y se añadieron las tablas exactas de posición del
  combinador → KD/RD → muesca, tanto de tracción como de frenado.
- `deposito-compresor.md` decía que el compresor auxiliar arrancaba por
  debajo de **4 kg**; la chuleta confirma **5 kg**.
- `armarios-proteccion.md` se reescribió por completo: el panel de
  defectos real de la 470 es Reset/MMOCD1/MMOCD2/DFD/MGOCD-MGDFD/MGRPB
  — **no incluye un relé de velocidad nula** como sí tiene la 448 (ese
  contenido estaba mal puesto en esta página). Se añadieron las listas
  completas de magnetotérmicos/interruptores/contactores de los armarios
  BT del Cm y del Rc, que no estaban.

**Qué se decidió y por qué:** se preguntó solo lo imprescindible (el
origen de un dato dudoso en un mensaje anterior) y se procesó el resto
del documento de forma autónoma, siguiendo el patrón ya acordado con la
Chuleta 448. Se dejó constancia en `puntos-a-contrastar.md` de dos cosas
que ni siquiera la propia chuleta resuelve: se contradice a sí misma
sobre si el GMA está en el lado derecho o el izquierdo del Rc, y usa dos
siglas distintas (MGOCD / MGDFD) para la misma protección.

**Problemas y cómo se resolvieron:** el sistema de enlaces automáticos
entre conceptos y averías (creado para la serie 448 en la sesión
anterior) habría enlazado por error términos de la 470 — "DFD", "CCOS1"
y "cuchilla MS" también existen en la 470 — hacia las páginas de
explicación de la 448. Se añadió un campo `scope` a cada entrada del
glosario (`src/lib/glossary.ts`) para que un término solo se enlace
dentro de las páginas de su propia serie, y se añadieron las entradas
equivalentes para la 470 apuntando a sus propias páginas. Se verificó en
el navegador (no solo leyendo el código) que el enlace de "DFD" en
`serie-470/averias.md` apunta a `serie-470/armarios-proteccion`, no a la
448.

**Pendiente:** confirmar en el armario real los dos puntos que ni la
propia chuleta resuelve (ubicación del GMA, MGOCD/MGDFD). Revisar si
`diferencias-448.md` y `diferencias-448-470-bateria.md` deberían
fusionarse ahora con el resto del contenido, al haber tanto contenido
nuevo específico de la 470.

---

## 2026-10-18 (noche, 2) — Enlaces automáticos entre conceptos y averías (serie 448)

**Qué se hizo:** se añadió un pequeño glosario (`src/lib/glossary.ts`) y un
plugin de remark (`src/lib/remarkGlossaryLinks.ts`, usando
`unist-util-visit`) que enlaza automáticamente, la primera vez que
aparece en cada página, cualquier término del glosario hacia la página
donde está explicado — sin tocar el `.md` a mano cada vez. Términos
iniciales: CCOS1, CCOS2, MMOCD1, MMOCD2, DFD y "cuchilla MS" (hacia
`equipo-electrico.md`) y "derivación en resistencias principales" (hacia
`averias.md`). Se conecta en `DocPage.tsx` como un `remarkPlugin` más,
junto a `remark-gfm`. Se añadió también un estilo (`a` subrayado en
discontinuo, color de acento) para que estos enlaces se distingan del
resto del texto.

**Qué se decidió y por qué:** el usuario pidió poder navegar de ida y
vuelta entre definiciones y averías (y entre conceptos) sin tener que
preguntar cada vez. Se preguntó el alcance (solo serie 448, elegido) y el
método: detección automática de términos frente a enlaces manuales
uno a uno; el usuario eligió automática. Para no crear enlaces raros con
siglas cortas y ambiguas (el riesgo que se le advirtió), el glosario es
una lista curada a mano (no cualquier sigla que aparezca en el texto), se
hace *match* con límites de palabra (`\b...\b`), nunca dentro de un
enlace/título/código ya existente, nunca hacia la propia página en la
que ya se está, y solo la primera aparición por página (para no llenar
el texto de enlaces repetidos).

**Problemas y cómo se resolvieron:** al probarlo en el navegador (no solo
leyendo el código) se vio que la primera mención de "cuchilla **MS**" en
`averias.md` no se enlazaba porque el **MS** en negrita rompe el nodo de
texto de Markdown en dos (el plugin solo puede buscar dentro de un mismo
nodo de texto, no a través de etiquetas como negrita). No bloqueó nada:
el plugin seguía buscando y acabó enlazando una mención posterior sin
negrita en la misma página. Queda como limitación conocida: un término
partido por formato (negrita, cursiva) en su única aparición de una
página no se enlazará.

**Pendiente:** extender el glosario a más términos y, si se quiere,
a las series 449/470 e infraestructura (de momento solo cubre la 448).

---

## 2026-10-18 (noche) — Explicación de la cuchilla MS

**Qué se hizo:** se añadió en `equipo-electrico.md` la explicación de la
**cuchilla MS** (seccionador del equipo de tracción): aísla
eléctricamente y pone a tierra el circuito de potencia de alta tensión
(motores de tracción, resistencias principales, pantógrafos, contactores
de línea y de calefacción/climatización), permitiendo intervenir sin
riesgo de electrocución por la tensión de catenaria. Enlazada con el
procedimiento de avería donde ya se usaba la cuchilla MS.

**Qué se decidió y por qué:** el usuario confirmó que, aunque el texto
está redactado con ayuda de IA, el contenido es correcto, igual que con
CCOS1/CCOS2 — se incorpora sin cita de fuente, siguiendo la petición
de la entrada anterior.

**Pendiente:** ninguno nuevo.

---

## 2026-10-18 (tarde) — Quitar citas de fuente del contenido de clase

**Qué se hizo:** por petición del usuario, se quitaron las citas de
fuente ("Fuente: ...") de las páginas de `content/` que las tenían — 23
archivos en total, entre `vehiculos/serie-448/`, `vehiculos/serie-470/`,
`vehiculos/serie-449/caracteristicas-generales.md` e
`infraestructura/`. Se preguntó primero al usuario hasta dónde llegar
(solo las citas de clase, o también las de la chuleta oficial, que
nombraban a una persona concreta), y confirmó que todas. Donde la línea
de fuente tenía además un aviso útil (p. ej. "no tiene valor
reglamentario", "pendiente de contrastar con la documentación oficial")
se conservó ese aviso quitando solo la atribución. Se renombró
`diferencias-448-470-audio.md` a `diferencias-448-470-bateria.md`, con
un título descriptivo del contenido en vez de la fuente. También se
generalizaron, donde hacía falta distinguir el origen de un dato frente
a la chuleta oficial, las referencias a "en clase" / "la clase", sin más
detalle ni nombres propios.

**Qué se decidió y por qué:** el usuario pidió no mantener en el
contenido ningún dato sobre la procedencia de los apuntes, ni citas que
nombraran a personas concretas. Se aplicó a todo el repositorio tras
confirmar el alcance con el usuario, no solo a la página que se estaba
editando en ese momento.

**Problemas y cómo se resolvieron:** en `puntos-a-contrastar.md` (470),
la referencia al origen se usaba repetidamente para contrastar dos
fuentes distintas (clase vs. chuleta), y en dos puntos para distinguir
dos sesiones de clase entre sí; se reescribió con cuidado para no perder
esa distinción (p. ej. "en una clase" / "en otra clase") en vez de un
simple borrado o un find-and-replace ciego. Antes de tocar cada archivo
se comprobó (regla de `CLAUDE.md`) que ninguno tenía un override activo
en Supabase.

**Pendiente:** ninguno nuevo.

---

## 2026-10-18 — Explicación de CCOS1 y CCOS2

**Qué se hizo:** el usuario preguntó dónde estaban definidos CCOS1/CCOS2
(solo aparecían nombrados, sin explicar, en `equipo-electrico.md`,
`cabina-armarios.md` y `averias.md`). Se añadió la explicación en
`equipo-electrico.md`: CCOS1 es el interruptor de mando de los motores de
tracción y de las resistencias de freno (es importante; se actúa sobre
él para evitar que les llegue la orden de tracción), CCOS2 gobierna el
segundo grupo de servicios auxiliares/confort; ambos se operan a mano
para aislar una avería o rearmar tras un disparo por sobrecorriente.

**Qué se decidió y por qué:** el usuario aportó primero una explicación
con las siglas "CCS1/CCS2" (sin la O) diciendo que la redacción venía de
una IA externa. Antes de incorporarla se preguntó explícitamente el
origen del dato y si las siglas eran un error tipográfico, siguiendo la
norma del proyecto de no dar por buena información no verificada. El
usuario confirmó que las siglas correctas son **CCOS** (como ya constaba
en el resto de los apuntes) y que el contenido, aunque redactado con
ayuda de IA, corresponde a lo visto en una clase que está siguiendo. El
usuario pidió además no citar fuentes en ningún apunte del proyecto, así
que se retiraron también las citas existentes en el resto del contenido
de la serie 470 (ver entrada siguiente).

**Problemas y cómo se resolvieron:** la discrepancia CCS/CCOS podría
haber llevado a escribir un término incorrecto en una página de
procedimientos de avería; se resolvió preguntando antes de editar en vez
de asumir que era un simple despiste.

**Pendiente:** ninguno nuevo.

---

## 2026-10-16 (tarde) — Explicación de DFD y enlaces cruzados entre páginas

**Qué se hizo:** el usuario preguntó qué significa "DFD, diferencial total
del circuito de tracción" y "derivación en resistencias principales"
(términos ya presentes en sus apuntes pero sin aclarar). Se explicó y,
tras su confirmación, se incorporó la aclaración al contenido en los tres
sitios donde aparece el término: `equipo-electrico.md` (definición
completa: el DFD vigila el circuito de tracción en conjunto, no un motor
en concreto, comparando lo que entra con lo que sale para detectar fugas
a masa), `cabina-armarios.md` (mención breve en el panel de defectos) y
`averias.md` (explicación de qué es una derivación, en el procedimiento
de "el disyuntor se abre al establecer tracción"). Se añadieron además
**enlaces internos de ida y vuelta** entre las tres páginas
(`[texto](#/vehiculos/serie-448/slug)`), usando el hash de React Router
directamente en el Markdown — no hay componente `Link` conectado al
renderer de `react-markdown`, así que se usan anclas `<a href="#/...">`
normales, que HashRouter recoge igual.

**Qué se decidió y por qué:** centralizar la definición completa de DFD
en `equipo-electrico.md` (es la página de referencia del circuito de
alta) y dejar en las otras dos páginas solo un enlace de vuelta, en vez
de repetir el texto completo tres veces — así una sola explicación queda
desactualizable en un solo sitio.

**Problemas y cómo se resolvieron:** no había precedente en el proyecto
de enlaces internos entre páginas de contenido, así que antes de darlo
por bueno se probó de verdad con Playwright (clic en el enlace de
`equipo-electrico` a `cabina-armarios` y vuelta): la URL cambia
correctamente (`#/vehiculos/serie-448/cabina-armarios` y viceversa) sin
recargar la página y sin errores de consola, confirmando que un simple
`<a href="#/...">` funciona con el `HashRouter` sin necesitar ningún
cambio de código. Antes de editar se comprobó (regla de `CLAUDE.md`) que
ninguna de las tres páginas tenía un override activo en Supabase.

**Pendiente:** ninguno nuevo. De paso, el procedimiento de "el disyuntor
no cierra" menciona "compresor auxiliar (ACPN + ACPS)" usados juntos, lo
que apunta a que no son duplicados sino un par (posible mando/potencia) —
no se ha cerrado la duda de `puntos-a-contrastar.md` sobre ACPN/ACPS,
pero este dato es una pista a favor de esa hipótesis.

---

## 2026-10-16 — Contenido completo del armario BT (448) y documento de arquitectura

**Qué se hizo:** se terminó de incorporar la foto numerada del armario BT
de la serie baja (448000–448011) a `content/vehiculos/serie-448/cabina-armarios.md`:
primero los puntos 1-13 (a partir de un texto pegado por el usuario), y
después los puntos 14-17 que faltaban (el usuario los pasó tras ver que la
foto numeraba hasta el 17). La foto en sí la subió el usuario desde el
editor de la app (confirmando que la conversión a WebP en el navegador
funciona en producción) y se movió de Supabase Storage al repositorio
(`public/content-images/vehiculos/serie-448/armario-bt-serie-baja.webp`)
para no depender de esa URL externa. Se añadió `content/vehiculos/serie-448/puntos-a-contrastar.md`
con las dudas que salieron del propio texto (siglas "Dass", posible
duplicado de magnetotérmico "Tren Tierra" 5e8TT/5e8, y la diferencia entre
ACPN y ACPS, ambos "compresor auxiliar"). Por último se creó
`ARQUITECTURA.md`, un documento de referencia que explica de una vez cómo
encajan la capa de contenido en git y la capa de edición en caliente de
Supabase (overrides, imágenes, login, caché de la PWA), pensado para que
otra sesión de Claude Code (en otro proyecto del usuario) lo pueda leer
sin contexto previo.

**Qué se decidió y por qué:** durante esta sesión se repitió varias veces
el mismo problema — el usuario editaba o yo actualizaba una página, y el
cambio no se veía porque: (a) el Service Worker de la PWA servía una
versión en caché antigua, (b) había contenido pendiente de hacer commit y
push, o (c) había un override guardado en Supabase tapando el contenido
nuevo de git. Se añadió a `CLAUDE.md` una regla permanente: antes de
editar cualquier `content/**/*.md`, comprobar primero (con la clave
pública de Supabase, de solo lectura) si esa página tiene un override
activo, e incorporarlo en vez de pisarlo a ciegas. El usuario preguntó
explícitamente si no sería mejor pasar toda la persistencia a Supabase;
se decidió que no, para no perder el historial de git ni el flujo de
redactar y revisar el contenido en conversación antes de publicarlo — el
problema real no era el diseño, era que faltaba esa comprobación.

**Problemas y cómo se resolvieron:** el mismo bug de caché de la PWA y el
mismo bug de override-tapando-contenido-nuevo aparecieron varias veces
seguidas por falta de ese hábito de comprobación, hasta que se formalizó
como regla en `CLAUDE.md`. Se diagnosticó además, leyendo directamente la
tabla `doc_overrides` con la clave pública, que un override creado por el
usuario al añadir la imagen a mano (antes de que se incorporaran los
puntos 14-17) se había quedado desfasado — confirmando la causa exacta del
problema en vez de suponerla.

**Pendiente:** confirmar en el armario real los tres puntos de
`puntos-a-contrastar.md` (Dass, 5e8TT/5e8, ACPN/ACPS). Copiar
`ARQUITECTURA.md` (o su contenido) al otro proyecto del usuario que está
documentando su propio proceso de construcción con un patrón similar
(Codespaces + VS Code + Claude Code).

---

## 2026-10-15 — Conversión a WebP en el navegador y arreglo de variables en Vercel

**Qué se hizo:** se resolvieron dos problemas de puesta en marcha del
backend Supabase y se añadió la conversión automática de imágenes a
WebP antes de subirlas. Por el lado de puesta en marcha: se detectó que
las credenciales reales de Supabase se habían escrito por error en
`.env.local.example` (que sí se sube a git) en vez de en `.env.local`
(ignorado); se movieron al sitio correcto y se añadió `.env.*.local` a
`.gitignore`. Después, en Vercel, el login seguía fallando con "Supabase
no está configurado" a pesar de haber añadido las variables de entorno y
hacer redeploy — se diagnosticó como el Service Worker de la PWA sirviendo
la build antigua en caché (confirmado al funcionar en una ventana de
incógnito); se resolvió desregistrando el Service Worker y limpiando el
almacenamiento del sitio en el navegador del usuario. Por el lado de
imágenes: se añadió `src/lib/imageOptimize.ts` (`toWebp()`), que usa
`createImageBitmap` + `<canvas>` para redimensionar a un máximo de 1600px
de ancho y convertir a WebP calidad 80 **en el propio navegador**, con el
mismo criterio que ya usaba `scripts/optimize-images.mjs` para las
imágenes del repo. Se enchufó en `handleImageUpload` de `DocPage.tsx`: si
la conversión falla (navegador sin soporte), se sube el archivo original
sin bloquear.

**Qué se decidió y por qué:** convertir en el cliente (no en un servidor
intermedio) porque no hay backend propio más allá de Supabase, y así las
fotos de móvil (normalmente .jpg pesados) llegan ya optimizadas al bucket
sin depender de ningún paso manual.

**Problemas y cómo se resolvieron:** sin herramienta de automatización de
navegador instalada en el entorno, se instaló Playwright + Chromium
puntualmente para probar de verdad la conversión (foto sintética de
3000×2000/35,5 KB → WebP 1600×1067/3,6 KB) y el flujo de "Editar sin
sesión abre el login", ambos con éxito y sin errores de consola. No se
pudo probar la subida real a Supabase Storage por no disponer de las
credenciales de login del usuario (correcto: no se piden contraseñas por
chat) — queda pendiente que el usuario la pruebe con una foto real desde
el móvil.

**Pendiente:** confirmar con el usuario que la subida de una imagen real
funciona de punta a punta en producción (login → subir foto → URL
pública insertada en el Markdown → visible desde otro dispositivo).

---

## 2026-10-13 — Backend con Supabase (imágenes y ediciones en la nube)

**Qué se hizo:** se añade Supabase como backend para dejar de depender
únicamente del `localStorage` del dispositivo. Se instala
`@supabase/supabase-js`, se crea `supabase/schema.sql` (tabla
`doc_overrides` con RLS, bucket de Storage `content-images` con políticas:
lectura pública, escritura solo para usuarios autenticados), y se añade
`src/lib/supabaseClient.ts`. Se reescribe `src/lib/overrides.ts`: las
lecturas (`getOverride`) siguen siendo síncronas contra una caché en
memoria que se rellena una vez al arrancar (`initOverrides()` en
`src/main.tsx`, antes del primer render), y solo las escrituras
(`saveOverride`/`clearOverride`) pasan a ser async contra Supabase. Se
añade autenticación simple (`src/lib/auth.ts`, `src/components/AuthContext.tsx`,
`src/components/LoginModal.tsx`) con botón "Entrar"/"Salir" en
`Layout.tsx`. En `DocPage.tsx`: el botón "✏️ Editar" ahora exige sesión
iniciada (si no, abre el modal de login), `handleSave`/`handleReset` son
async y muestran errores en pantalla, se añade un input de subida de
imagen que sube el archivo al bucket de Supabase Storage e inserta la URL
pública en el Markdown, y `ContentImage` ya reconoce URLs absolutas
(`http`/`https`) además de las rutas relativas de `public/content-images/`.
Se crea `.env.local.example` con las variables `VITE_SUPABASE_URL` y
`VITE_SUPABASE_ANON_KEY` (sin valores reales).

**Qué se decidió y por qué:** el usuario corrigió que no quería quedarse
solo con git — "quiero algo robusto, no tengo ningún problema en crear un
backend" — y ya estaba viendo la app desplegada en Vercel. Se decidió
(vía preguntas al usuario): backend **Supabase** (Postgres + Storage +
Auth) frente a Vercel Postgres+Blob o Firebase; alcance limitado a
**imágenes y ediciones desde el móvil/la app** (las notas "oficiales"
siguen escribiéndose como Markdown en git por conversación con Claude, eso
no cambia); y **login simple** solo para el usuario, que protege
únicamente las acciones de escritura (subir imagen, guardar edición) — la
lectura/navegación de la app sigue siendo pública. El patrón de caché
síncrona rellenada al arrancar se eligió para no tener que convertir a
async toda la cadena de lectura existente (`content.ts`, `Home.tsx`,
`SectionPage.tsx`, `SearchOverlay.tsx`), que no necesitaron ningún cambio.

**Problemas y cómo se resolvieron:** ninguno durante la implementación;
`npx tsc -b` y `npm run build` pasan limpios. Pendiente de probar contra un
proyecto Supabase real (aún no creado por el usuario).

**Pendiente:**
- El usuario tiene que crear su proyecto en Supabase, ejecutar
  `supabase/schema.sql` en el SQL Editor, crear su propio usuario en
  Authentication → Add user, y copiar el Project URL + la anon public key
  desde Project Settings → API.
- Configurar esas dos variables (`VITE_SUPABASE_URL`,
  `VITE_SUPABASE_ANON_KEY`) tanto en `.env.local` (local) como en las
  Environment Variables del proyecto en Vercel (producción).
- Probar en un dispositivo real: login, editar una página, subir una
  imagen, y comprobar que se ve igual desde otro dispositivo/navegador.
- Hacer commit y push de todo este trabajo junto con `BITACORA.md` y
  `CLAUDE.md` (pendiente desde la entrada anterior).

---

## 2026-10-13 — Creación de la bitácora y de CLAUDE.md

**Qué se hizo:** por petición expresa, se crea `BITACORA.md` en la raíz,
reconstruyendo el historial completo a partir de `git log` y de la
transcripción de la sesión. A continuación se crea `CLAUDE.md` con una
instrucción permanente: mantener la bitácora al día al cierre de cada
sesión con cambios (fecha, qué se hizo, qué se decidió y por qué, problemas
y solución, pendientes) y recordar hacer commit y push para que no se
pierda — motivado porque los codespaces se borran a menudo y la bitácora es
el único registro que perdura entre entornos.

**Qué se decidió y por qué:** una entrada por sesión/hito, de más reciente a
más antigua, con fecha, qué se hizo, qué se decidió y por qué, problemas y
cómo se resolvieron, y pendientes — pensado para poder retomar el proyecto
dentro de meses sin recordar los detalles. A partir de ahora, mantener la
bitácora pasa a ser un hábito de cierre de sesión, no un encargo puntual.

**Problemas:** el repositorio solo tiene **un archivo de sesión** en
`~/.claude/projects/-workspaces--Zuchfeierer/` (no hay transcripciones
separadas por sesión), así que todo el relato de "qué se decidió y por qué"
de las entradas anteriores viene del propio historial de esta conversación,
contrastado con los archivos y commits reales — no de documentos de sesión
independientes.

**Pendiente:** hacer **commit y push** de `BITACORA.md` y `CLAUDE.md` (aún
no confirmados en git a falta de que el usuario lo pida).

---

## 2026-10-06 — Ampliación de la serie 448 y línea R16

**Commit:** `ae39b4a` — *Ampliar serie 448 (paneles, compresores, RC, puesta
a tierra) y añadir R16*.

**Qué se hizo:** sesión larga de preguntas y respuestas del usuario (que
está repasando para su examen/habilitación) sobre detalles concretos de la
serie 448, incorporados uno a uno en las páginas ya existentes:

- Paneles neumáticos: un panel por coche (no centralizado); llave **B12**
  (corta el aire a cilindros de freno y antibloqueo, con el **calderín**
  como referencia para localizarla); **207** (balona de un bogie, con el
  presostato de mínima saltando a 6,5 bar) y **202** (balonas de todo el
  coche); **M6** (patines: bajan con aire, suben con muelles; cerrar M6
  para subir uno pillado a mano); llaves **B-21** (TDP) y **B13** (TFA).
- Freno: aclarado que **KBR** (servicio) y **FM3** (segundo freno/auxilio)
  actúan sobre los mismos cilindros, así que cerrar la B12 de un bogie
  condena los dos a la vez.
- Tracción: cadena completa regulador → cofre de relés → motores piloto
  PM1/PM2 → árboles de levas KD/RD → conexión serie/paralelo o shuntados.
  Esto se corrigió **dos veces** en la misma sesión porque el sentido del
  movimiento (quién mueve a quién) se dio la vuelta por error una vez.
- Remolque con cabina (Rc): ahí están físicamente el compresor principal,
  el panel neumático y el secador (lado izquierdo), y el cofre de
  baterías, el cargador y el convertidor estático (lado derecho); para
  llegar al convertidor hace falta puesta a tierra y una de las 10 llaves
  de la caja de llaves, pero no hay ninguna actuación que hacer ahí.
- Puesta a tierra: se reordenó para que la **llave de tres vías** (condena
  eléctrica y neumática de los pantógrafos) sea el primer paso, con la
  llave máster y el aislamiento de alta después; se añadió que en doble
  composición la alta tensión no pasa por el Scharfenberg (solo 72 V de
  mando), así que basta con hacerla en la primera unidad.
- Infraestructura: nueva línea **R16 (Tarragona–Tortosa)**, con
  L'Ametlla de Mar (señal de salida, agujas a 30 km/h, aislador de
  sección) y L'Ampolla–Perelló (apeadero sin señales, referencia visual
  de un hotel).

**Qué se decidió y por qué:** seguir aplicando el patrón ya establecido de
**"grep antes de editar"**: cuando el usuario repite o matiza algo, se
comprueba primero si ya estaba escrito antes de tocar el archivo, para no
duplicar ni perder matices ya correctos. El propio usuario validó este
método explícitamente en una sesión anterior ("no te cortes en repetir...
peor es que me lo calle").

**Problemas encontrados y cómo se resolvieron:** al revisar el flujo de
tracción, el primer intento decía "cada árbol mueve un motor piloto"
cuando es al revés (el motor piloto mueve el árbol); el usuario lo
corrigió y se reescribió la página con la secuencia completa del manual
para evitar más confusión.

**Qué quedó pendiente:**
- El **freno de estacionamiento** de la 448 se mencionó pero el usuario
  pidió explícitamente dejarlo para más adelante (aún no tiene página
  propia).
- La línea R16 solo tiene dos paradas (L'Ametlla de Mar, L'Ampolla–Perelló)
  de un recorrido más largo Tarragona–Tortosa.
- Al final de la sesión se hizo commit y **push a GitHub** (confirmado:
  `origin/main` queda igualado con `ae39b4a`).

---

## 2026-10-03 (tarde) — Infraestructura de Tarragona, serie 448 (chuleta) y serie 470 (apuntes de clase)

**Commit:** `ec383e8` — *Infraestructura de Tarragona, serie 448 y serie 470
desde chuleta y audios*.

**Qué se hizo:**
- **Infraestructura → Línea de Tarragona**: se construyó con apuntes de
  clase del usuario: Sants, Bellvitge,
  El Prat de Llobregat, Garraf, Sitges, Vilanova i la Geltrú, Sant Vicenç
  de Calders, Roda de Barà/Roda de Mar, Salomó, Valls y La Plana–Picamoixons.
  Organizado en submenús: Recomendaciones generales, Estaciones, Velocidades,
  Puntos singulares, Señalización.
- El usuario aclaró que se había equivocado de serie: dijo que se iba a
  habilitar en la "447" y en realidad es la **448**. Se **renombró** toda
  la carpeta `content/vehiculos/serie-447/` a `serie-448/` (placeholder que
  hasta entonces estaba vacío).
- Se recibió la **"Chuleta 448"** (PDF del Dpto. de Formación de Tarragona,
  Ramón Ripoll): documento de referencia mucho más completo que los apuntes
  de clase. Con él se construyeron las páginas de la 448: características
  generales, equipo eléctrico, tuberías y presión, paneles y llaves, freno
  de servicio y auxiliar, freno electroneumático/reostático/combinado,
  tracción y motores piloto, circuito de lazo, puertas y alarma, cabina y
  armarios BT, procedimientos (encendido, cambio de cabina, apagado,
  desacople, remolque, puesta a tierra), restricciones de velocidad y
  averías.
- En paralelo, el usuario fue pasando **apuntes de clase de la serie 470**
  (que comparte mucho con la 448, pero no tiene paneles neumáticos
  centralizados). Se creó `content/vehiculos/serie-470/` con sus propias
  páginas y, de forma explícita, una página **"Puntos a contrastar"**
  recogiendo las discrepancias entre lo visto en clase sobre la 470 y lo
  que decía la chuleta de la 448 (tensiones de motores, umbral del
  gobernol, llave de la TDP/TFA, numeración de coches...), en vez de
  decidir unilateralmente cuál era correcta.

**Qué se decidió y por qué:** cuando una fuente (clase, chuleta, memoria
del usuario) contradice a otra, **no se resuelve la contradicción por
cuenta propia**: se anota como punto a contrastar y se deja que el usuario
decida, porque son procedimientos de seguridad y seguridad eléctrica/neumática
reales, no contenido genérico.

**Problemas encontrados y cómo se resolvieron:** ninguno técnico reseñable;
el principal fue de comunicación (el lapsus 447/448), resuelto renombrando
la carpeta y limpiando las referencias cruzadas que aún decían "447".

**Qué quedó pendiente:** la lista de "Puntos a contrastar" de la 470 seguía
abierta al cierre de esta sesión (se fue resolviendo punto por punto en la
sesión del 6 de octubre, pero no todos).

---

## 2026-10-03 (mediodía) — Búsqueda global, Modo Socorro, puesta en marcha

**Commit:** `9d39448` — *Añadir búsqueda global, Modo Socorro, puesta en
marcha y profundizar freno/SD*.

**Qué se hizo:**
- **Búsqueda global**: icono de lupa en la cabecera (visible en cualquier
  pantalla, no solo en Inicio) y atajo de teclado `/`. Busca en título,
  resumen, etiquetas **y en el texto completo** de los apuntes (antes solo
  buscaba desde la portada). Al elegir un resultado, navega a la página
  **y además hace scroll automático y resalta** el párrafo exacto donde
  aparece el término, en vez de dejar al usuario a buscarlo a mano.
  Técnicamente: `getSnippet()` en `content.ts`, componente
  `SearchOverlay.tsx`, y en `DocPage.tsx` un `TreeWalker` sobre el DOM ya
  renderizado para envolver la coincidencia en un `<mark>` y hacer
  `scrollIntoView`.
- **Modo Socorro** (página nueva en la 449): a diferencia del resto de la
  app, su contenido vino de que el usuario investigó por su cuenta con
  otra IA (citando documentos de Scribd) y pegó el resultado para que se
  organizara. Se marcó explícitamente con un aviso de que esa fuente es
  menos fiable que el manual interno y que había que contrastar el dato
  más concreto (la referencia "16-S10" del conmutador del armario de
  térmicos) antes de darlo por bueno.
- **Puesta en marcha y parada** (página nueva en la 449): encendido
  automático (con el caso particular de que el pantógrafo 2 no sube solo
  si está seccionado o si el SD está abierto) y manual, y la secuencia de
  apagado completo.
- Se profundizó mucho el **freno de servicio** de la 449 a partir de
  correcciones del usuario en varias idas y vueltas: el *blending*
  eléctrico/neumático con el dinamómetro, BCU y WSP como "dos ordenadores
  del COSMOS", el canal directo (la TFA no frena, solo sirve de señal de
  referencia/bucle de control) frente al canal indirecto (con
  distribuidor, sí usa aire de la TFA), y el **fallo triple** (BCU + WSP +
  distribuidor) como escenario de "tren inútil". También se corrigió un
  error propio: ante un fallo de TCU la vía manual correcta es el
  **seccionador de distribución (SD)**, no el disyuntor (lo que se había
  escrito antes).

**Qué se decidió y por qué:** cuando el usuario aporta un dato que suena a
corrección pero resulta que ya estaba bien escrito, se le dice
explícitamente que no hacía falta el cambio (en vez de reescribir sin
necesidad) — surgió porque el propio usuario preguntó "¿a lo mejor estoy
indicando información que ya existía?" y se le explicó el proceso de
comprobar antes de editar.

**Problemas encontrados y cómo se resolvieron:**
- Error propio sobre el procedimiento de fallo de TCU (disyuntor en vez de
  SD): corregido en cuanto el usuario lo señaló, en dos archivos
  (`averias.md` y `equipo-electrico.md` de la 449).
- El usuario reportó en un momento que la app mostraba contenido antiguo:
  se diagnosticó como **caché del navegador** (no un fallo del código) y
  se le indicó recargar forzado o limpiar el Service Worker si había usado
  `npm run preview` alguna vez.

**Qué quedó pendiente:** nada explícito; esta sesión se cerró entrando
directamente en la siguiente (infraestructura y 448/470 por chuleta y clase).

---

## 2026-09-07 — Correcciones de freno/SD, apretar-aflojar eléctrico, fotos reales

**Commit:** `3b58bfd` — *Corregir SD, aislamiento de frenos y añadir
apretar/aflojar eléctrico; fotos reales*.

**Qué se hizo:**
- Reestructuración de la ficha de cada vehículo: la ficha técnica general
  pasa de estar en la página raíz del vehículo a un submenú propio
  **"Características generales"** (orden `-1`, para que aparezca primero)
  — cambio que el propio usuario ya había hecho a mano en el repo antes
  de pedir las siguientes correcciones *(deducido: el diff llega con ese
  reparto ya hecho sobre el disco)*.
- Corrección del **seccionador de distribución (SD)**: se explicó la
  diferencia entre circular en simple (no hace falta cambiar de cabina, se
  sube el pantógrafo del semitrén útil) y en mando múltiple (si la
  derivación está en la unidad acoplada, sí hay que ir a su cabina).
- Aislamiento de frenos: se dejó explícito que en la 449 **solo se puede
  aislar neumáticamente** (a diferencia de la serie 447, donde sí se
  puede aislar la parte eléctrica), con tabla exacta eje → panel (A4/A5)
  → llave para servicio y estacionamiento.
- Nuevo método: **apretar/aflojar el freno de estacionamiento
  eléctricamente**, sin aislar con llave y trinquetes (cuadradillo del
  EP-Compact para bogies compartidos, tetones del panel auxiliar para
  los extremos) — con nota de que el método tradicional sigue siendo el
  único válido ante una avería real.
- Se sustituyeron más diagramas dibujados a mano por fotos/esquemas reales
  que fue aportando el usuario (situación de cofres completa, esquema de
  potencia con leyenda, distribución real de bogies/ejes), seguidas del
  mismo proceso de optimización a WebP del hito anterior.

**Qué se decidió y por qué:** cuando el usuario corrige algo que ya estaba
bien y resulta que además destapa un error real relacionado (el caso del
SD en vez de disyuntor para el TCU), se valida explícitamente que la
corrección sí aportó valor, para que el usuario no deje de avisar por
miedo a estar repitiendo algo ya sabido.

**Problemas encontrados y cómo se resolvieron:** ninguno técnico; el
grueso de esta sesión fue puramente de contenido (correcciones de dominio
del propio usuario, que es quien mejor conoce el material real).

**Qué quedó pendiente:** seguir recibiendo fotos reales para ir
sustituyendo cualquier esquema dibujado a mano que quedase.

---

## 2026-08-29 — Fotos reales del manual (WebP) y pipeline de imágenes

**Commit:** `0a16443` — *Sustituir diagramas SVG por fotos reales del
manual (WebP) en serie 449*.

**Qué se hizo:** el usuario empezó a pasar imágenes reales del manual de
la 449 (circuito de potencia, panel de generación de TFA, situación de
cofres A1-A2, distribución de bogies/ejes). Al intentar procesarlas se
descubrió una limitación: **las imágenes pegadas directamente en el chat
no se pueden guardar como archivo** — solo se "ven" para describirlas, no
hay herramienta para extraer esos píxeles a disco. Primero se intentó
compensar **redibujando a mano en SVG** lo que se veía en las fotos
(diagramas de bloques, el esquema de bogies/ejes), pero para una **foto
real de hardware** (el panel de generación de TFA, con 20 puntos
numerados) se decidió no redibujarla, porque ahí sí importa la posición
física exacta y un redibujado podía inducir a error.

Se resolvió creando una carpeta **`imagenes-pendientes/`** como buzón: el
usuario arrastra el archivo real ahí (sí es un archivo de verdad, con ruta
en disco), y desde ahí se mueve a `public/content-images/...` y se
referencia en el Markdown. Como las fotos reales pesaban mucho (cientos de
KB cada una) se añadió **`sharp`** como dependencia y un script
**`scripts/optimize-images.mjs`** que convierte cualquier `.png`/`.jpg` de
esa carpeta a `.webp` (calidad 80, ahorro de alrededor del 90%) antes de
integrarla.

**Qué se decidió y por qué:**
- Diagramas conceptuales (esquemas de bloques, flujos) → se pueden
  recrear en SVG si hace falta, porque lo importante es la lógica, no el
  pixel exacto.
- Fotos de hardware real (paneles, componentes físicos) → nunca se
  redibujan; se espera al archivo real, aunque tarde más.
- Todas las imágenes reales pasan por el optimizador a WebP antes de
  entrar al repo, para no disparar el peso de la PWA.

**Problemas encontrados y cómo se resolvieron:** la limitación de no poder
guardar imágenes pegadas en el chat se detectó por prueba y error (se
intentó, no funcionó, y entonces se explicó la limitación al usuario y se
propuso la carpeta buzón como solución estable).

**Qué quedó pendiente:** seguir sustituyendo el resto de SVG dibujados a
mano por fotos reales conforme fueran llegando (resuelto progresivamente
en los hitos del 7 de septiembre y el 3 de octubre).

---

## 2026-08-28 — Primera aproximación: andamiaje completo de la PWA

**Commit:** `a093c02` — *primera aproximacion.*

**Qué se hizo:** a partir de la idea inicial del usuario (una app
móvil/responsive para consultar apuntes de maquinista de tren, dividida en
Vehículos / Infraestructura / Normativa, habilitándose en la línea de
media distancia de Tarragona), se decidió y construyó de una vez:

- **Stack**: Vite + React + TypeScript + Tailwind, PWA instalable
  (`vite-plugin-pwa`), `HashRouter` (para que funcione bajo un sub-path de
  GitHub Pages sin configurar el servidor).
- **Contenido en Markdown** dentro del propio repo (`content/`), con un
  script de build (`scripts/build-content.mjs`) que vuelca todo a un JSON
  (`src/content/index.generated.json`) consumido por la app. Elegido
  frente a una base de datos porque no hay backend ni coste, y es editable
  directamente por el usuario o por Claude.
- **Estructura de submenús por carpetas**: un archivo `serie-449.md` como
  padre y una carpeta `serie-449/` con archivos hijos (p. ej.
  `equipo-electrico.md`) — así una ficha larga se reparte en pantallas más
  cortas sin necesitar un campo extra en el frontmatter.
- **Edición desde la app**: botón "Editar" en cada ficha que guarda los
  cambios en `localStorage` del dispositivo (sin backend), con botón
  "Exportar .md" para bajar el archivo actualizado y subirlo al repo — paso
  intermedio pensado explícitamente para poder migrar a una base de datos
  más adelante sin rehacer la app.
- Generación de **iconos de la PWA** (192/512 px) con un PNG hecho a mano
  por `scripts/make-icons.mjs` (sin librerías de imagen instaladas en el
  entorno).
- Contenido de ejemplo creado como placeholder para que la estructura se
  viera funcionando: `serie-463-civia.md` (vehículo de ejemplo),
  `serie-447/` (vehículo aún sin datos reales — renombrado a 448 el
  2026-10-03), una línea de ejemplo en Infraestructura, y un ejemplo de
  normativa de paso a nivel desprotegido.
- Se añadió `.gitignore` (no existía) tras detectar que `node_modules/` y
  algunos artefactos de build (`vite.config.js`/`.d.ts`,
  `*.tsbuildinfo` generados por `tsc -b` sobre `vite.config.ts`) estaban
  apareciendo como archivos para comitear.

**Qué se decidió y por qué:** Markdown + JSON generado en vez de base de
datos, porque el uso es personal/de estudio y así no hay que mantener
infraestructura de servidor; con la capa de datos (`src/lib/content.ts`)
aislada para poder cambiar la implementación el día que haga falta
compartir la app con más gente.

**Problemas encontrados y cómo se resolvieron:**
- El usuario pidió explícitamente no ser interrumpido con preguntas de
  confirmación mientras se montaba el andamiaje ("no preguntes nada, dale
  todo seguido"), así que se abandonó el intento de usar
  `npm create vite@latest` (interactivo) y se crearon los archivos
  directamente con las herramientas de escritura.
- Confusión puntual del usuario sobre si se había ejecutado `npm run dev`
  o no; se explicó qué hacía exactamente el comando y se dejó el servidor
  parado para que lo arrancara él mismo cuando quisiera.

**Qué quedó pendiente:** el resto de contenido real (de momento todo
placeholder/ejemplo); no se abordó Infraestructura ni Normativa en
profundidad hasta sesiones muy posteriores (y Normativa, a fecha de esta
bitácora, sigue sin desarrollarse más allá del ejemplo inicial).

---

## 2026-08-27 — Arranque del proyecto

**Commit:** `070633f` — *Create README.md* (README mínimo con el nombre
del repo; origen del repositorio en GitHub, conectado desde el principio a
`github.com/lucusapp/-Zuchfeierer`) *(deducido: este commit parece el de
creación del repositorio desde GitHub, anterior a cualquier trabajo de
Claude Code en esta sesión)*.

**Qué se hizo:** primer mensaje del usuario planteando el objetivo del
proyecto: una app para consultar apuntes de su profesión de maquinista de
tren, mientras se habilita en la línea de media distancia de Tarragona,
dividida en Vehículos / Infraestructura / Normativa.

**Qué se decidió y por qué:** antes de escribir nada, se preguntó al
usuario por el tipo de app (PWA responsive vs. app nativa) y por cómo
quería gestionar el contenido con el tiempo (Markdown en el repo vs. panel
con base de datos). Se decidió **PWA responsive** y **Markdown en el
repo**, dejando explícito que se podría migrar a base de datos más
adelante si la app se llegaba a compartir con más gente — esa decisión de
arquitectura se mantuvo sin cambios durante el resto del proyecto.

**Problemas encontrados:** ninguno (sesión de solo planteamiento; el
andamiaje se construyó al día siguiente).

**Qué quedó pendiente:** todo el desarrollo, abordado a partir del
2026-08-28.
