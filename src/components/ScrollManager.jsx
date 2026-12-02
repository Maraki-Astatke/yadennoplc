import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On every in-app navigation: scroll to the #hash target if there is one
 * (e.g. /contact#quote → the quotation form), otherwise to the top of the page.
 * React Router does neither on its own.
 *
 * Moving to a different page jumps instantly; a link to a section on the
 * page you are already on scrolls smoothly.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef(pathname)
  const firstRender = useRef(true)

  useEffect(() => {
    // First load: leave it to the browser (it already handles #hash and refresh position)
    if (firstRender.current) {
      firstRender.current = false
      return undefined
    }

    const samePage = prevPath.current === pathname
    prevPath.current = pathname
    const behavior = samePage ? 'smooth' : 'instant'

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior })
      return undefined
    }

    // Wait a tick so the new page has rendered before looking for the target
    const id = decodeURIComponent(hash.slice(1))
    const timer = setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior, block: 'start' })
      else window.scrollTo({ top: 0, left: 0, behavior })
    }, 0)
    return () => clearTimeout(timer)
  }, [pathname, hash, key])

  return null
}
