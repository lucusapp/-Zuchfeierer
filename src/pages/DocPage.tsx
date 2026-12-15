import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { remarkGlossaryLinks } from '../lib/remarkGlossaryLinks'
import { getChildren, getDoc, isEdited } from '../lib/content'
import { clearOverride, saveOverride } from '../lib/overrides'
import { downloadTextFile, toMarkdown } from '../lib/exportDoc'
import { SECTIONS, type Doc, type Section } from '../lib/types'
import { useAuth } from '../components/AuthContext'
import LoginModal from '../components/LoginModal'
import { CONTENT_IMAGES_BUCKET, supabase } from '../lib/supabaseClient'
import { toWebp } from '../lib/imageOptimize'

// Para una página de línea (frontmatter meta.layout: "linea"), cada hijo se
// despliega en la misma página en vez de navegar a otra — una estación o un
// tramo entre dos estaciones, con sus puntos singulares dentro.
function LineaNodo(props: { section: Section; doc: Doc }) {
  const { section, doc } = props
  const esTramo = doc.meta.tipo === 'tramo'

  return (
    <details className="group rounded-lg bg-rail-800 border border-rail-700 open:border-rail-accent">
      <summary className="flex items-center gap-3 px-3 py-3 cursor-pointer select-none list-none">
        <span
          className={
            esTramo
              ? 'shrink-0 h-2 w-2 rounded-full bg-slate-600 ml-1'
              : 'shrink-0 h-3 w-3 rounded-full bg-rail-accent'
          }
        />
        <div className="min-w-0 flex-1">
          <div className={esTramo ? 'text-sm text-slate-400 italic' : 'font-medium'}>
            {doc.title}
          </div>
          {doc.summary && <div className="text-xs text-slate-500">{doc.summary}</div>}
        </div>
        <span className="text-slate-500 group-open:rotate-90 transition-transform">›</span>
      </summary>
      {doc.body.trim() ? (
        <div className="prose-content px-3 pb-3 pl-8">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${doc.slug}`]]}
            components={{ img: ContentImage, h2: CategoryHeading, blockquote: AlertBlockquote }}
          >
            {doc.body}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="px-3 pb-3 pl-8 text-sm text-slate-500">Pendiente de completar.</p>
      )}
    </details>
  )
}

function metaToText(meta: Record<string, string>): string {
  return Object.entries(meta)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
}

function textToMeta(text: string): Record<string, string> {
  const meta: Record<string, string> = {}
  for (const line of text.split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1).trim()
    if (key) meta[key] = value
  }
  return meta
}

// Las imágenes de esquemas viven en public/content-images/ y se referencian en el
// Markdown con ruta relativa a esa carpeta (ej. "vehiculos/serie-448/cuadro.png"),
// para que funcionen igual en local y desplegadas bajo un sub-path de GitHub Pages.
function ContentImage(props: { src?: string; alt?: string }) {
  if (!props.src) return null
  const url = /^https?:\/\//.test(props.src)
    ? props.src
    : `${import.meta.env.BASE_URL}content-images/${props.src}`

  // Los iconos de señales (y cualquier otro icono pequeño reutilizable) viven
  // en una carpeta "/senales/" o "/iconos/" y se usan dentro de texto o de
  // tablas: sin marco, sin margen grande, alineados con el texto.
  const esIcono = /\/(senales|iconos)\//.test(props.src)
  if (esIcono) {
    // La baliza previa es un marcador de texto, no una señal en sí: un poco
    // más pequeña que los iconos de señales (semáforo, velocidad máxima).
    const esBalizaPrevia = /baliza-previa\.svg$/.test(props.src)
    // Los carteles de cambio de canal y las pantallas de proximidad a la
    // bifurcación son apaisados (rectángulo ancho con poste a un lado), no
    // cuadrados como el resto de iconos: ancho automático en vez de forzar
    // un cuadrado, para no deformarlos.
    const esCambioCanal = /cambio-canal|pantalla-proximidad/.test(props.src)
    // Los paneles de velocidad con varias indicaciones apiladas (anuncio o
    // señal) son más altos que anchos: más alto que el resto de iconos, con
    // ancho automático para no deformar los círculos/rombos apilados.
    const esVelocidadApilada = /(anuncio|senal)-velocidad-\d+-\d/.test(props.src)
    // La señal con pajarita (semáforo + pajarita debajo) es un icono
    // compuesto, mucho más alto que ancho: mismo tratamiento que los
    // paneles de velocidad apilados.
    const esSenalConPajarita = /senal-con-pajarita|amarillo-\w+-pantalla/.test(props.src)
    const claseIcono = esCambioCanal
      ? 'inline-block align-middle h-7 w-auto'
      : esVelocidadApilada || esSenalConPajarita
        ? 'inline-block align-middle h-12 w-auto'
        : esBalizaPrevia
          ? 'inline-block align-middle h-6 w-6'
          : 'inline-block align-middle h-8 w-8'
    return (
      <img
        src={url}
        alt={props.alt ?? ''}
        loading="lazy"
        className={claseIcono}
      />
    )
  }

  return (
    <img
      src={url}
      alt={props.alt ?? ''}
      loading="lazy"
      className="rounded-lg border border-rail-700 my-3 max-w-full max-h-[420px] mx-auto block"
    />
  )
}

function getPlainText(node: ReactNode): string {
  if (typeof node === 'string') return node
  if (typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getPlainText).join('')
  if (node && typeof node === 'object' && 'props' in (node as { props?: unknown })) {
    return getPlainText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}

// Detecta el tipo de avería por el texto del encabezado ("Eléctrico", "Neumático",
// "Frenos"...) para pintar cada categoría con un color distinto, en vez de que todas
// las secciones se vean igual separadas solo por un párrafo.
const CATEGORY_STYLES: { match: RegExp; color: string; bg: string }[] = [
  { match: /eléctric/i, color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  { match: /neumátic/i, color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  { match: /\bfreno/i, color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  { match: /mecánic/i, color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' },
]

// Icono por tema/elemento, para la rejilla de acceso a los "hijos" de un
// vehículo o documento (averías, equipo eléctrico, puesta en marcha...). Se
// busca por título, con un icono genérico de reserva si no coincide nada.
const CHILD_ICONS: { match: RegExp; icon: string }[] = [
  { match: /aver[ií]a/i, icon: '🛠️' },
  { match: /caracter[ií]stica/i, icon: 'ℹ️' },
  { match: /equipo.*el[ée]ctric|el[ée]ctric.*equipo/i, icon: '⚡' },
  { match: /equipo.*mec[áa]nic|mec[áa]nic.*equipo/i, icon: '⚙️' },
  { match: /neum[áa]tic/i, icon: '💨' },
  { match: /\bfreno/i, icon: '🛑' },
  { match: /socorro/i, icon: '🚨' },
  { match: /puesta en marcha|encendido/i, icon: '🔑' },
  { match: /puerta|estribo/i, icon: '🚪' },
  { match: /contrastar/i, icon: '❓' },
  { match: /cabina|armario/i, icon: '🎛️' },
  { match: /tracci[óo]n/i, icon: '🚆' },
  { match: /protecci[óo]n/i, icon: '🛡️' },
  { match: /procedimiento/i, icon: '📜' },
  { match: /se[ñn]aliza[cz]i[óo]n|se[ñn]ales|aspecto/i, icon: '🚦' },
  { match: /velocidad/i, icon: '⏱️' },
  { match: /recomendaci[óo]n/i, icon: '💡' },
  { match: /recurso/i, icon: '📚' },
  { match: /megafon[ií]a/i, icon: '📢' },
]

function childIcon(title: string): string {
  return CHILD_ICONS.find((c) => c.match.test(title))?.icon ?? '📄'
}

function CategoryHeading(props: { children?: ReactNode }) {
  const text = getPlainText(props.children)
  const category = CATEGORY_STYLES.find((c) => c.match.test(text))
  if (!category) {
    return <h2 className="text-lg font-semibold text-rail-accent mt-6 mb-2">{props.children}</h2>
  }
  return (
    <h2
      className="text-lg font-semibold mt-6 mb-2 py-1.5 px-3 rounded-r border-l-4"
      style={{ color: category.color, borderLeftColor: category.color, background: category.bg }}
    >
      {props.children}
    </h2>
  )
}

// Una cita que empieza por 🚨 es una alerta operativa (p.ej. "no podemos
// irnos sin X"), más grave que una nota normal: se pinta en rojo para que
// destaque claramente del resto del contenido.
function AlertBlockquote(props: { children?: ReactNode }) {
  const text = getPlainText(props.children)
  if (text.trimStart().startsWith('🚨')) {
    return (
      <blockquote className="border-l-4 border-red-500 bg-red-950/50 px-3 py-2 text-sm text-red-100 mb-4 rounded-r font-medium">
        {props.children}
      </blockquote>
    )
  }
  return (
    <blockquote className="border-l-4 border-rail-accent bg-rail-900 px-3 py-2 text-sm text-slate-300 mb-4 rounded-r">
      {props.children}
    </blockquote>
  )
}

function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

type Averia = { title: string; body: string }
type AveriaCategoria = { title: string; averias: Averia[] }

// Las páginas de averías tienen una estructura fija: "## Categoría" y, dentro,
// "### Nombre de la avería" con su explicación debajo. En vez de pintarlo todo
// de corrido, se separa en categorías (rejilla de acceso rápido) y cada
// avería se pliega en un <details>, para no tener que hacer scroll por un
// texto larguísimo para llegar a la que te interesa.
function parseAverias(markdown: string): { intro: string; categorias: AveriaCategoria[] } {
  const lines = markdown.split('\n')
  const introLines: string[] = []
  const categorias: AveriaCategoria[] = []
  let currentCategoria: AveriaCategoria | null = null
  let currentAveria: Averia | null = null
  let buffer: string[] = []

  function flushAveria() {
    if (currentAveria) currentAveria.body = buffer.join('\n').trim()
    buffer = []
  }

  for (const line of lines) {
    const h2 = /^##\s+(.*)/.exec(line)
    const h3 = /^###\s+(.*)/.exec(line)
    if (h2) {
      flushAveria()
      currentAveria = null
      currentCategoria = { title: h2[1].trim(), averias: [] }
      categorias.push(currentCategoria)
      continue
    }
    if (h3) {
      flushAveria()
      currentAveria = { title: h3[1].trim(), body: '' }
      if (currentCategoria) currentCategoria.averias.push(currentAveria)
      continue
    }
    if (currentCategoria) buffer.push(line)
    else introLines.push(line)
  }
  flushAveria()

  return { intro: introLines.join('\n').trim(), categorias }
}

const AVERIA_CATEGORY_ICONS: { match: RegExp; icon: string }[] = [
  { match: /el[ée]ctric/i, icon: '⚡' },
  { match: /neum[áa]tic/i, icon: '💨' },
  { match: /\bfreno/i, icon: '🛑' },
  { match: /mec[áa]nic/i, icon: '⚙️' },
]

function averiaCategoriaIcon(title: string): string {
  return AVERIA_CATEGORY_ICONS.find((c) => c.match.test(title))?.icon ?? '🛠️'
}

function AveriasView(props: { section: Section; slug: string; body: string }) {
  const { section, slug, body } = props
  const { intro, categorias } = parseAverias(body)
  const markdownComponents = { img: ContentImage, blockquote: AlertBlockquote }

  return (
    <div>
      {intro && (
        <div className="prose-content mb-4">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${slug}`]]}
            components={markdownComponents}
          >
            {intro}
          </ReactMarkdown>
        </div>
      )}

      {categorias.length > 1 && (
        <div className="grid grid-cols-2 gap-3 mb-6">
          {categorias.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() =>
                document
                  .getElementById(`cat-${slugify(cat.title)}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="flex flex-col items-center text-center gap-1.5 rounded-lg bg-rail-800 border border-rail-700 px-3 py-4 hover:border-rail-accent transition-colors"
            >
              <span className="text-3xl leading-none">{averiaCategoriaIcon(cat.title)}</span>
              <span className="font-medium text-sm">{cat.title}</span>
              <span className="text-xs text-slate-400">
                {cat.averias.length} {cat.averias.length === 1 ? 'avería' : 'averías'}
              </span>
            </button>
          ))}
        </div>
      )}

      {categorias.map((cat) => (
        <div key={cat.title} id={`cat-${slugify(cat.title)}`} className="mb-6 scroll-mt-20">
          <h2 className="text-lg font-semibold text-rail-accent mt-6 mb-2">{cat.title}</h2>
          <div className="space-y-2">
            {cat.averias.map((av) => (
              <details
                key={av.title}
                className="group rounded-lg bg-rail-800 border border-rail-700 open:border-rail-accent"
              >
                <summary className="flex items-center justify-between gap-2 px-3 py-3 cursor-pointer select-none list-none font-medium">
                  {av.title}
                  <span className="shrink-0 text-slate-500 group-open:rotate-90 transition-transform">
                    ›
                  </span>
                </summary>
                <div className="prose-content px-3 pb-3">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${slug}`]]}
                    components={markdownComponents}
                  >
                    {av.body}
                  </ReactMarkdown>
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

type Seccion = { title: string; body: string }

// Páginas con `meta.layout: "secciones"`: cada "## Epígrafe" se pliega en un
// <details>, para no tener que hacer scroll por un texto largo con muchos
// apartados independientes entre sí.
function parseSecciones(markdown: string): { intro: string; secciones: Seccion[] } {
  const lines = markdown.split('\n')
  const introLines: string[] = []
  const secciones: Seccion[] = []
  let current: Seccion | null = null
  let buffer: string[] = []

  function flush() {
    if (current) current.body = buffer.join('\n').trim()
    buffer = []
  }

  for (const line of lines) {
    const h2 = /^##\s+(.*)/.exec(line)
    if (h2) {
      flush()
      current = { title: h2[1].trim(), body: '' }
      secciones.push(current)
      continue
    }
    if (current) buffer.push(line)
    else introLines.push(line)
  }
  flush()

  return { intro: introLines.join('\n').trim(), secciones }
}

function SeccionesView(props: { section: Section; slug: string; body: string }) {
  const { section, slug, body } = props
  const { intro, secciones } = parseSecciones(body)
  const markdownComponents = { img: ContentImage, blockquote: AlertBlockquote }

  return (
    <div>
      {intro && (
        <div className="prose-content mb-4">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${slug}`]]}
            components={markdownComponents}
          >
            {intro}
          </ReactMarkdown>
        </div>
      )}

      <div className="space-y-2">
        {secciones.map((sec) => (
          <details
            key={sec.title}
            className="group rounded-lg bg-rail-800 border border-rail-700 open:border-rail-accent"
          >
            <summary className="flex items-center justify-between gap-2 px-3 py-3 cursor-pointer select-none list-none font-medium text-rail-accent">
              {sec.title}
              <span className="shrink-0 text-slate-500 group-open:rotate-90 transition-transform">
                ›
              </span>
            </summary>
            <div className="prose-content px-3 pb-3">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${slug}`]]}
                components={markdownComponents}
              >
                {sec.body}
              </ReactMarkdown>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export default function DocPage() {
  const params = useParams<{ section: string; slug: string; '*': string }>()
  const { section, slug } = params
  const rest = params['*']
  const fullSlug = slug ? (rest ? `${slug}/${rest}` : slug) : undefined

  const meta = SECTIONS.find((s) => s.id === section)
  const doc = meta && fullSlug ? getDoc(section as Section, fullSlug) : undefined

  const { session } = useAuth()
  const [editing, setEditing] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [form, setForm] = useState<{
    title: string
    summary: string
    tags: string
    metaText: string
    body: string
  } | null>(null)
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  const location = useLocation()
  const contentRef = useRef<HTMLDivElement>(null)
  const highlight = (location.state as { highlight?: string } | null)?.highlight

  // Al llegar desde la búsqueda global con una palabra a resaltar, la localizamos
  // dentro del contenido ya renderizado, la marcamos y hacemos scroll hasta ahí,
  // en vez de dejar al usuario en la parte de arriba de la página a buscarla a mano.
  useEffect(() => {
    const root = contentRef.current
    if (!root) return

    root.querySelectorAll('mark[data-search-highlight]').forEach((mark) => {
      const parent = mark.parentNode
      if (!parent) return
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark)
      parent.removeChild(mark)
    })

    const q = highlight?.trim().toLowerCase()
    if (!q) return

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let node: Node | null
    while ((node = walker.nextNode())) {
      const text = node.textContent ?? ''
      const idx = text.toLowerCase().indexOf(q)
      if (idx !== -1 && node.textContent) {
        const range = document.createRange()
        range.setStart(node, idx)
        range.setEnd(node, idx + q.length)
        const mark = document.createElement('mark')
        mark.dataset.searchHighlight = 'true'
        mark.className = 'search-highlight'
        range.surroundContents(mark)
        mark.scrollIntoView({ behavior: 'smooth', block: 'center' })
        break
      }
    }
  }, [highlight, doc?.slug, doc?.body])

  if (!meta || !doc || !section || !fullSlug) return <Navigate to="/" replace />

  const currentSection = section as Section
  const currentSlug = fullSlug
  const edited = isEdited(currentSection, currentSlug)
  const children = getChildren(currentSection, currentSlug)

  const segments = currentSlug.split('/')
  const parentSlug = segments.length > 1 ? segments.slice(0, -1).join('/') : null
  const backTo = parentSlug ? `/${section}/${parentSlug}` : `/${section}`
  const backLabel = parentSlug ? '← Volver' : `← ${meta.label}`

  function startEditing(doc: Doc) {
    if (!session) {
      setLoginOpen(true)
      return
    }
    setForm({
      title: doc.title,
      summary: doc.summary,
      tags: doc.tags.join(', '),
      metaText: metaToText(doc.meta),
      body: doc.body,
    })
    setEditing(true)
  }

  async function handleSave() {
    if (!form) return
    setSaving(true)
    setSaveError(null)
    const { error } = await saveOverride(currentSection, currentSlug, {
      title: form.title,
      summary: form.summary,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      meta: textToMeta(form.metaText),
      body: form.body,
    })
    setSaving(false)
    if (error) {
      setSaveError(error)
      return
    }
    setEditing(false)
    setForm(null)
    // Forzar relectura del override recién guardado.
    window.location.reload()
  }

  async function handleReset() {
    if (!confirm('¿Descartar los cambios guardados y volver al contenido original?')) return
    const { error } = await clearOverride(currentSection, currentSlug)
    if (error) {
      alert(error)
      return
    }
    window.location.reload()
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || !form) return
    if (!supabase) {
      setSaveError('Supabase no está configurado todavía.')
      return
    }
    setUploading(true)
    setSaveError(null)

    const baseName = file.name.replace(/\.[^.]+$/, '')
    let upload: Blob = file
    let contentType = file.type
    let extension = file.name.split('.').pop() ?? 'jpg'
    try {
      upload = await toWebp(file)
      contentType = 'image/webp'
      extension = 'webp'
    } catch {
      // Si el navegador no puede convertirla (formato raro, API no soportada),
      // se sube el archivo original tal cual en vez de bloquear la subida.
    }

    const path = `${currentSection}/${currentSlug}/${Date.now()}-${baseName}.${extension}`
    const { error } = await supabase.storage
      .from(CONTENT_IMAGES_BUCKET)
      .upload(path, upload, { contentType })
    setUploading(false)
    if (error) {
      setSaveError(error.message)
      return
    }
    const { data } = supabase.storage.from(CONTENT_IMAGES_BUCKET).getPublicUrl(path)
    const markdown = `\n![${baseName}](${data.publicUrl})\n`
    const textarea = bodyRef.current
    if (textarea) {
      const start = textarea.selectionStart ?? form.body.length
      const end = textarea.selectionEnd ?? form.body.length
      const newBody = form.body.slice(0, start) + markdown + form.body.slice(end)
      setForm({ ...form, body: newBody })
    } else {
      setForm({ ...form, body: form.body + markdown })
    }
  }

  function handleExport(doc: Doc) {
    downloadTextFile(`${currentSlug.replace(/\//g, '-')}.md`, toMarkdown(doc))
  }

  const metaEntries = Object.entries(doc.meta).filter(
    ([k, v]) => v && v !== '—' && k !== 'layout' && k !== 'tipo',
  )

  if (editing && form) {
    return (
      <div className="space-y-3">
        <h1 className="text-lg font-bold">Editando: {doc.title}</h1>

        <label className="block text-sm">
          Título
          <input
            className="mt-1 w-full rounded-lg bg-rail-800 border border-rail-700 px-3 py-2"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          Resumen
          <input
            className="mt-1 w-full rounded-lg bg-rail-800 border border-rail-700 px-3 py-2"
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          Etiquetas (separadas por comas)
          <input
            className="mt-1 w-full rounded-lg bg-rail-800 border border-rail-700 px-3 py-2"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          Ficha técnica (una línea por dato: <code>clave: valor</code>)
          <textarea
            className="mt-1 w-full rounded-lg bg-rail-800 border border-rail-700 px-3 py-2 font-mono text-xs"
            rows={5}
            value={form.metaText}
            onChange={(e) => setForm({ ...form, metaText: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          Contenido (Markdown)
          <textarea
            ref={bodyRef}
            className="mt-1 w-full rounded-lg bg-rail-800 border border-rail-700 px-3 py-2 font-mono text-xs"
            rows={16}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          Añadir imagen
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleImageUpload}
            className="mt-1 w-full text-xs"
          />
          {uploading && <p className="text-xs text-slate-400 mt-1">Subiendo imagen…</p>}
        </label>

        {saveError && <p className="text-sm text-red-400">{saveError}</p>}

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 rounded-lg bg-rail-accent text-rail-950 font-semibold py-2 disabled:opacity-60"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
          <button
            onClick={() => {
              setEditing(false)
              setForm(null)
              setSaveError(null)
            }}
            className="rounded-lg border border-rail-700 px-4 py-2 text-sm"
          >
            Cancelar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Link to={backTo} className="text-sm text-slate-400 hover:text-rail-accent">
          {backLabel}
        </Link>
        <div className="flex gap-3 text-sm">
          <button onClick={() => startEditing(doc)} className="text-rail-accent">
            ✏️ Editar
          </button>
        </div>
      </div>

      <h1 className="text-xl font-bold mt-2 mb-1 flex items-center gap-2">
        {doc.title}
        {edited && (
          <span className="text-[10px] uppercase tracking-wide bg-rail-accent/20 text-rail-accent px-2 py-0.5 rounded-full">
            Editado en este dispositivo
          </span>
        )}
      </h1>
      {doc.summary && <p className="text-sm text-slate-400 mb-3">{doc.summary}</p>}

      {doc.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {doc.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-wide bg-rail-700 text-slate-300 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {metaEntries.length > 0 && (
        <div className="rounded-lg bg-rail-800 border border-rail-700 mb-4 overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {metaEntries.map(([key, value]) => (
                <tr key={key} className="border-b border-rail-700 last:border-0">
                  <td className="px-3 py-1.5 text-slate-400 capitalize w-2/5">
                    {key.replace(/_/g, ' ')}
                  </td>
                  <td className="px-3 py-1.5">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(() => {
        const esAverias = currentSlug === 'averias' || currentSlug.endsWith('/averias')
        const esSecciones = doc.meta.layout === 'secciones'
        const bodyBlock = doc.body.trim() && (
          <div className="prose-content" ref={contentRef}>
            {esAverias ? (
              <AveriasView section={currentSection} slug={currentSlug} body={doc.body} />
            ) : esSecciones ? (
              <SeccionesView section={currentSection} slug={currentSlug} body={doc.body} />
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm, [remarkGlossaryLinks, `#/${section}/${currentSlug}`]]}
                components={{ img: ContentImage, h2: CategoryHeading, blockquote: AlertBlockquote }}
              >
                {doc.body}
              </ReactMarkdown>
            )}
          </div>
        )
        const esLinea = doc.meta.layout === 'linea'
        return (
          <>
            {esLinea && bodyBlock}

            {children.length > 0 && esLinea && (
              <div className="space-y-2 mt-2">
                <h2 className="text-sm uppercase tracking-wide text-slate-400 mt-4 mb-1">
                  Estaciones
                </h2>
                {children.map((child) => (
                  <LineaNodo key={child.slug} section={currentSection} doc={child} />
                ))}
              </div>
            )}

            {children.length > 0 && !esLinea && (
              <div className="mt-2">
                <h2 className="text-sm uppercase tracking-wide text-slate-400 mt-4 mb-2">
                  Sistemas / temas
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {children.map((child) => (
                    <Link
                      key={child.slug}
                      to={`/${section}/${child.slug}`}
                      className="flex flex-col items-center text-center gap-1.5 rounded-lg bg-rail-800 border border-rail-700 px-3 py-4 hover:border-rail-accent transition-colors"
                    >
                      <span className="text-3xl leading-none">{childIcon(child.title)}</span>
                      <span className="font-medium text-sm">{child.title}</span>
                      {child.summary && (
                        <span className="text-xs text-slate-400 line-clamp-2">{child.summary}</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {!esLinea && bodyBlock}
          </>
        )
      })()}

      {edited && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-rail-800 pt-4">
          <button
            onClick={() => handleExport(doc)}
            className="rounded-lg bg-rail-800 border border-rail-700 px-3 py-2 text-sm"
          >
            ⬇️ Exportar .md
          </button>
          <button
            onClick={handleReset}
            className="rounded-lg border border-red-900 text-red-400 px-3 py-2 text-sm"
          >
            Restablecer original
          </button>
          <p className="text-xs text-slate-500 basis-full">
            Este cambio está guardado en la nube (Supabase) y se ve igual en todos los
            dispositivos. Para que también quede en el repositorio, exporta el archivo y súbelo a{' '}
            <code className="bg-rail-800 px-1 rounded">
              content/{section}/{currentSlug}.md
            </code>
            .
          </p>
        </div>
      )}

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  )
}
