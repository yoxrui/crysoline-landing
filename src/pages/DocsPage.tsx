import { useEffect } from 'react'

export default function DocsPage() {
  useEffect(() => {
    window.location.replace('https://docs.crysoline.moe')
  }, [])

  return null
}
