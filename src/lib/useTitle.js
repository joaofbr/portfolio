import { useEffect } from 'react'

const SITE = 'João Pedro Francisco'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · Desenvolvedor full stack .NET`
  }, [title])
}
