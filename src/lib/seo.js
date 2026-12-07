import { useEffect } from 'react'
export function useSEO(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Yalora` : 'Yalora — Craft you can live in'
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
