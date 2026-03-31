import { hasSupabaseConfig, supabase } from './supabaseClient'

const STORAGE_KEY = 'academia-belgrano-leads'

const buildPayload = (formData, mode) => ({
  lead_type: mode,
  full_name: formData.fullName,
  age: formData.age ? Number(formData.age) : null,
  category: formData.category || null,
  phone: formData.phone,
  email: formData.email || null,
  message: formData.message || null,
  created_at: new Date().toISOString(),
})

const persistLocally = (payload) => {
  const currentItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  currentItems.push(payload)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentItems))
}

export async function submitRegistration(formData, mode = 'registration') {
  const payload = buildPayload(formData, mode)

  if (!hasSupabaseConfig) {
    persistLocally(payload)

    return {
      success: true,
      mode: 'local',
      message: 'Lead guardado en modo local. Configura Supabase para publicarlo.',
    }
  }

  const { error } = await supabase.from('registrations').insert(payload)

  if (error) {
    throw new Error(error.message)
  }

  return {
    success: true,
    mode: 'supabase',
    message: 'Inscripcion enviada correctamente.',
  }
}
