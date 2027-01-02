import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))

    // Safety net: guarantee content is never left stuck at opacity: 0.
    const safety = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('is-visible'))
    }, 1200)

    let obs = null
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              obs.unobserve(e.target)
            }
          })
        },
        { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
      )
      els.forEach((el) => obs.observe(el))
    }

    return () => {
      window.clearTimeout(safety)
      if (obs) obs.disconnect()
    }
  }, [])
}
export default useReveal
