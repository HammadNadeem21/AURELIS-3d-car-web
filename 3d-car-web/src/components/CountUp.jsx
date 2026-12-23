import { useEffect, useRef, useState } from 'react'

function format(value, decimals) {
  if (decimals > 0) return value.toFixed(decimals)
  return Math.round(value).toLocaleString('en-US')
}

/**
 * Animates from 0 to `end` the first time the number scrolls into view.
 * Renders the final value immediately when reduced motion is preferred.
 */
export default function CountUp({
  end,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1700,
  className = '',
  startOnMount = false,
}) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setValue(end)
      return undefined
    }

    let raf = 0
    let observer
    let timeout = 0

    const run = () => {
      if (started.current) return
      started.current = true
      const t0 = performance.now()
      const tick = (now) => {
        const progress = Math.min(Math.max((now - t0) / duration, 0), 1)
        const eased = 1 - Math.pow(1 - progress, 4)
        setValue(end * eased)
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    if (startOnMount) {
      timeout = window.setTimeout(run, 280)
    } else if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              run()
              observer.disconnect()
            }
          })
        },
        { threshold: 0.35 },
      )
      observer.observe(node)
    } else {
      run()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timeout)
      observer?.disconnect()
    }
  }, [end, duration, startOnMount])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(value, decimals)}
      {suffix}
    </span>
  )
}
