import { useEffect } from 'react'

const ensureMeta = (selector, attribute, value) => {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, value)
    document.head.appendChild(element)
  }

  return element
}

export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | Academia de Futbol Belgrano`

    const descriptionTag = ensureMeta('meta[name="description"]', 'name', 'description')
    const ogTitleTag = ensureMeta('meta[property="og:title"]', 'property', 'og:title')
    const ogDescriptionTag = ensureMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
    )

    descriptionTag.setAttribute('content', description)
    ogTitleTag.setAttribute('content', `${title} | Academia de Futbol Belgrano`)
    ogDescriptionTag.setAttribute('content', description)
  }, [description, title])
}
