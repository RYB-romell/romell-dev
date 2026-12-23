import { useEffect, useState } from 'react'

export const RESUME_PDF_PATH = '/resume/Romell-Yenyi-Boh-CV.pdf'
export const RESUME_PDF_FILENAME = 'Romell-Yenyi-Boh-CV.pdf'

export type ResumePdfAvailability = 'checking' | 'available' | 'unavailable' | 'error'

export function useResumePdfAvailability(): ResumePdfAvailability {
  const [availability, setAvailability] = useState<ResumePdfAvailability>('checking')

  useEffect(() => {
    let active = true

    fetch(RESUME_PDF_PATH, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        if (!active) return
        const contentType = response.headers.get('content-type')?.toLowerCase() ?? ''
        setAvailability(
          response.ok && contentType.includes('application/pdf') ? 'available' : 'unavailable',
        )
      })
      .catch(() => {
        if (active) setAvailability('error')
      })

    return () => {
      active = false
    }
  }, [])

  return availability
}
