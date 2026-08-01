import { useEffect } from 'react'

interface SEOOptions {
  title: string
  description: string
}

/** Sets document title + meta description on page mount. Keeps SEO
 *  concerns colocated with each page rather than duplicated in JSX. */
export function useSEO({ title, description }: SEOOptions) {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)
  }, [title, description])
}
