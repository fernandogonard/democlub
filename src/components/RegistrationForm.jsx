import { useState, useTransition } from 'react'
import { categories } from '../data/siteData'
import { submitRegistration } from '../services/registrationService'

const initialState = {
  fullName: '',
  age: '',
  category: '',
  phone: '',
  email: '',
  message: '',
}

function RegistrationForm({ mode = 'registration', title, compact = false }) {
  const [formData, setFormData] = useState(initialState)
  const [feedback, setFeedback] = useState(null)
  const [isPending, startTransition] = useTransition()

  const isContact = mode === 'contact'

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFeedback(null)

    startTransition(async () => {
      try {
        const response = await submitRegistration(formData, mode)
        setFeedback({ type: 'success', message: response.message })
        setFormData(initialState)
      } catch (error) {
        setFeedback({
          type: 'error',
          message: 'No pudimos enviar el formulario. Intenta nuevamente en unos minutos.',
        })
      }
    })
  }

  return (
    <section className={`form-card ${compact ? 'form-card--compact' : ''}`}>
      <div>
        <p className="eyebrow">{isContact ? 'Contacto directo' : 'Inscripciones abiertas'}</p>
        <h3>{title}</h3>
        <p>
          {isContact
            ? 'Dejanos tus datos y te respondemos con informacion sobre pruebas, horarios y vacantes.'
            : 'Completa los datos para reservar una entrevista o una clase de prueba.'}
        </p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Nombre completo
          <input name="fullName" value={formData.fullName} onChange={handleChange} required />
        </label>

        {!isContact ? (
          <label>
            Edad
            <input
              name="age"
              type="number"
              min="4"
              max="99"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </label>
        ) : null}

        {!isContact ? (
          <label>
            Categoria de interes
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Seleccionar</option>
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name} · {category.ages}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label>
          Telefono
          <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={handleChange} />
        </label>

        <label className="form-grid__full">
          {isContact ? 'Consulta' : 'Mensaje adicional'}
          <textarea name="message" rows="4" value={formData.message} onChange={handleChange} />
        </label>

        <button className="button button--primary form-submit" type="submit" disabled={isPending}>
          {isPending ? 'Enviando...' : isContact ? 'Enviar consulta' : 'Quiero mi vacante'}
        </button>

        {feedback ? (
          <p className={`form-feedback form-feedback--${feedback.type}`}>{feedback.message}</p>
        ) : null}
      </form>
    </section>
  )
}

export default RegistrationForm
