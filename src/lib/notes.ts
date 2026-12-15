import { toWebp } from './imageOptimize'
import { CONTENT_IMAGES_BUCKET, isSupabaseConfigured, supabase } from './supabaseClient'

// Bandeja de notas sueltas (ver tabla `dictation_notes` en supabase/schema.sql):
// apuntes rápidos dictados desde el móvil para procesar más tarde en una
// sesión de Claude Code y convertir en contenido real de content/**/*.md.
// El texto de la nota es la pista de dónde colocar la imagen adjunta, si la hay.
export type DictationNote = {
  id: string
  created_at: string
  body: string
  image_url: string | null
  processed: boolean
  processed_at: string | null
}

export async function listNotes(): Promise<DictationNote[]> {
  if (!isSupabaseConfigured || !supabase) return []
  const { data, error } = await supabase
    .from('dictation_notes')
    .select('*')
    .order('created_at', { ascending: false })
  if (error || !data) return []
  return data as DictationNote[]
}

async function uploadNoteImage(image: File): Promise<{ url?: string; error?: string }> {
  if (!supabase) return { error: 'Supabase no está configurado todavía.' }
  let upload: Blob = image
  let contentType = image.type
  let extension = image.name.split('.').pop() ?? 'jpg'
  try {
    upload = await toWebp(image)
    contentType = 'image/webp'
    extension = 'webp'
  } catch {
    // Si el navegador no puede convertirla, se sube el archivo original.
  }
  const path = `notas/${Date.now()}.${extension}`
  const { error } = await supabase.storage
    .from(CONTENT_IMAGES_BUCKET)
    .upload(path, upload, { contentType })
  if (error) return { error: error.message }
  return { url: supabase.storage.from(CONTENT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl }
}

export async function addNote(body: string, image?: File): Promise<{ error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase no está configurado todavía.' }
  }

  let image_url: string | null = null
  if (image) {
    const result = await uploadNoteImage(image)
    if (result.error) return { error: result.error }
    image_url = result.url ?? null
  }

  const { error } = await supabase.from('dictation_notes').insert({ body, image_url })
  if (error) return { error: error.message }
  return {}
}

// Permite retomar una nota ya guardada para corregirla o añadirle algo (texto
// y/o una foto nueva) en vez de tener que crear una nota aparte.
export async function editNote(id: string, body: string, image?: File): Promise<{ error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase no está configurado todavía.' }
  }

  const update: { body: string; image_url?: string } = { body }
  if (image) {
    const result = await uploadNoteImage(image)
    if (result.error) return { error: result.error }
    update.image_url = result.url
  }

  const { error } = await supabase.from('dictation_notes').update(update).eq('id', id)
  if (error) return { error: error.message }
  return {}
}

export async function setNoteProcessed(id: string, processed: boolean): Promise<{ error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase no está configurado todavía.' }
  }
  const { error } = await supabase
    .from('dictation_notes')
    .update({ processed, processed_at: processed ? new Date().toISOString() : null })
    .eq('id', id)
  if (error) return { error: error.message }
  return {}
}

export async function deleteNote(id: string): Promise<{ error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase no está configurado todavía.' }
  }
  const { error } = await supabase.from('dictation_notes').delete().eq('id', id)
  if (error) return { error: error.message }
  return {}
}
