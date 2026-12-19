## Arquitectura

Antes de tocar nada relacionado con contenido, overrides, imágenes o
Supabase, lee ARQUITECTURA.md — explica cómo encajan la capa de git (el
contenido permanente) y la capa de Supabase (edición en caliente e
imágenes), y por qué hay que comprobar los overrides antes de editar un
`.md` (ver más abajo).

## Bitácora

Este proyecto lleva su historial en BITACORA.md. Los codespaces se borran a
menudo, así que es el único registro que perdura.

Al terminar una sesión en la que se haya cambiado código o tomado una
decisión, añade una entrada al principio del archivo con: fecha, qué se hizo,
qué se decidió y por qué, problemas y su solución, y qué queda pendiente.
Recuérdame hacer commit y push para que no se pierda.

## Overrides de Supabase antes de editar contenido

Las páginas de `content/**/*.md` pueden tener una edición guardada desde la
app (tabla `doc_overrides` en Supabase), que sustituye por completo al
contenido del Markdown mientras exista. Si edito el `.md` sin comprobarlo,
puedo hacer invisible una edición real del usuario sin que ninguno de los
dos se entere.

Antes de editar cualquier archivo de `content/**/*.md`, consulta primero si
esa página tiene un override activo:

```bash
source <(grep -v '^#' .env.local | sed 's/^/export /')
curl -s "$VITE_SUPABASE_URL/rest/v1/doc_overrides?section=eq.<section>&slug=eq.<slug>&select=updated_at,body" \
  -H "apikey: $VITE_SUPABASE_ANON_KEY" -H "Authorization: Bearer $VITE_SUPABASE_ANON_KEY"
```

Si devuelve una fila: avisa al usuario de que existe, enséñale qué contiene
y usa ese contenido (no el `.md` desactualizado) como base de la edición, en
vez de pisarlo a ciegas. Al terminar, recuérdale pulsar "Restablecer
original" en la app para quitar el override ya redundante — borrarlo
requiere su sesión, no se puede hacer con la clave pública.

## Bandeja de notas al empezar sesión

Al principio de cada sesión nueva (antes de que el usuario pida nada en
concreto), comprueba si hay notas pendientes en la bandeja (`/notas` en la
app, tabla `dictation_notes` en Supabase):

```bash
source <(grep -v '^#' .env.local | sed 's/^/export /')
curl -s "$VITE_SUPABASE_URL/rest/v1/dictation_notes?processed=eq.false&select=id,created_at,body,image_url" \
  -H "apikey: $VITE_SUPABASE_ANON_KEY" -H "Authorization: Bearer $VITE_SUPABASE_ANON_KEY"
```

Si hay alguna, avisa al usuario de lo que contiene (texto e imagen si la
tiene) antes de seguir con lo que haya pedido, y ofrécete a incorporarla al
contenido real. El texto de la nota es la pista de dónde colocar la imagen
adjunta, si la hay. Nunca escribas en esta tabla (ni para marcarla como
procesada ni para borrarla) — al terminar de incorporarla, pide al usuario
que la marque o la borre él mismo desde la app.

## Estado de git al empezar sesión

Este proyecto se trabaja desde más de un sitio (por ejemplo, un Codespace de
GitHub y una sesión de Claude Code en la nube) — cada uno con su propia
copia del repositorio, sin visibilidad sobre lo que pasa en la otra hasta
que hay un push de por medio.

Al principio de cada sesión nueva (antes de que el usuario pida nada en
concreto), comprueba el estado de git:

```bash
git status --short
git fetch origin
git log origin/main..HEAD --oneline   # commits locales sin pushear
git log HEAD..origin/main --oneline   # commits remotos que esta copia no tiene
```

- Si hay cambios sin commitear o commits locales sin pushear: avisa al
  usuario antes de seguir — puede ser trabajo de una sesión anterior en
  este mismo sitio que se quedó a medias — y ofrécete a terminarlo
  (commit + push) antes de atender lo nuevo.
- Si `origin/main` tiene commits que esta copia no tiene: avisa de que hay
  cambios subidos desde otro sitio (probablemente otra sesión) y haz
  `git pull` antes de seguir, para partir siempre del estado más reciente
  y no trabajar sobre una versión desactualizada del proyecto.
