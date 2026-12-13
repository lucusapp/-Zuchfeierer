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

export async function addNote(body: string, image?: File): Promise<{ error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase no está configurado todavía.' }
  }

  let image_url: string | null = null
  if (image) {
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
    image_url = supabase.storage.from(CONTENT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl
  }

  const { error } = await supabase.from('dictation_notes').insert({ body, image_url })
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
