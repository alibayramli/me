import { useRef, type MouseEvent, type ReactNode } from 'react'

const PortfolioDisclosure = ({ label, children }: { label: string; children: ReactNode }) => {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<Animation>(null)

  const toggle = (event: MouseEvent<HTMLElement>) => {
    const details = detailsRef.current
    const panel = panelRef.current
    if (!details || !panel?.animate) return

    const running = animationRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion && !running) return

    event.preventDefault()
    if (running) {
      running.reverse()
      if (reduceMotion) running.finish()
      return
    }

    const opening = !details.open
    // Keep the native content visible until the closing animation finishes.
    details.open = true

    const duration = 250
    const animation = panel.animate(
      { gridTemplateRows: ['0fr', '1fr'] },
      { duration, easing: 'ease-in-out', fill: 'both' },
    )
    if (!opening) {
      animation.currentTime = duration
      animation.reverse()
    }

    animationRef.current = animation
    animation.onfinish = () => {
      details.open = animation.playbackRate > 0
      animationRef.current = null
      animation.cancel()
    }
  }

  return (
    <details ref={detailsRef} className="portfolio-disclosure">
      <summary onClick={toggle}>{label}</summary>
      <div ref={panelRef} className="portfolio-disclosure-panel">
        <div>{children}</div>
      </div>
    </details>
  )
}

export default PortfolioDisclosure
