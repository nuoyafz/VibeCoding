import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ScanEye, Sparkles, X } from 'lucide-react'
import { cn } from '../lib/utils'

interface EasterEggOverlayProps {
  active: boolean
  xray: boolean
  onToggleXray: () => void
  onClose: () => void
}

interface Ripple {
  id: number
  x: number
  y: number
}

/**
 * Hidden / Triggerable Easter Egg:
 * 1. Live Optical Liquid Glass Magnifying Loupe following cursor with spring physics,
 *    using SVG <feDisplacementMap> RGB chromatic dispersion (#lg-lens-refract) to warp
 *    and prism-split REAL live DOM text & cards anywhere on the page!
 * 2. Click anywhere to drop iridescent caustic water ripples!
 * 3. Toggle "Design Engineer X-Ray" to inspect nested border-radius & optical specs live!
 */
export function EasterEggOverlay({
  active,
  xray,
  onToggleXray,
  onClose,
}: EasterEggOverlayProps) {
  const rawX = useMotionValue(-300)
  const rawY = useMotionValue(-300)
  const lensX = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.5 })
  const lensY = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.5 })
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState<Ripple[]>([])

  useEffect(() => {
    if (!active) return

    const initX = window.innerWidth / 2
    const initY = window.innerHeight / 2
    rawX.set(initX - 96)
    rawY.set(initY - 96)
    setCoords({ x: Math.round(initX), y: Math.round(initY) })

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 96)
      rawY.set(e.clientY - 96)
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) })
    }

    const onDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random()
      setRipples((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }])
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 950)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key.toLowerCase() === 'x') onToggleXray()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, rawX, rawY, onClose, onToggleXray])

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Top-center Floating HUD Control Capsule */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="lg-optical-island fixed top-20 left-1/2 z-50 flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-full px-4 py-2 shadow-2xl"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
              彩蛋已激活：全站光学液态透镜
            </span>
            <span className="hidden font-mono text-[11px] text-slate-600 tabular-nums sm:inline dark:text-zinc-300">
              X:{coords.x} Y:{coords.y} · IOR 1.52
            </span>

            <button
              type="button"
              onClick={onToggleXray}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-all',
                xray
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'lg-btn text-slate-800 dark:text-zinc-100'
              )}
            >
              <ScanEye className="h-3.5 w-3.5" strokeWidth={1.85} />
              X-Ray 参数透视 (X)
            </button>

            <button
              type="button"
              onClick={onClose}
              className="lg-btn inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.85} />
              退出 (ESC)
            </button>
          </motion.div>

          {/* Caustic Click Ripples */}
          {ripples.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0.85, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.8 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: r.x - 60, top: r.y - 60 }}
              className="pointer-events-none fixed z-50 h-[120px] w-[120px] rounded-full border-2 border-sky-400/70 shadow-[0_0_24px_rgba(99,102,241,0.6),inset_0_0_18px_rgba(244,114,182,0.5)]"
            />
          ))}

          {/* Live Cursor-Following Optical Liquid Glass Lens (192x192) */}
          <motion.div
            style={{ x: lensX, y: lensY }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="pointer-events-none fixed top-0 left-0 z-50 h-48 w-48 rounded-full"
          >
            {/* Real SVG feDisplacementMap RGB Chromatic Lens */}
            <div
              style={{
                backdropFilter: 'url(#lg-lens-refract) saturate(2.1) contrast(1.06)',
                WebkitBackdropFilter: 'blur(2px) saturate(2.1)',
              }}
              className="h-full w-full rounded-full border-2 border-white/95 bg-gradient-to-br from-white/25 via-transparent to-indigo-400/15 shadow-[inset_0_3px_2px_rgba(255,255,255,0.98),inset_6px_0_14px_-4px_rgba(56,189,248,0.45),inset_-6px_0_14px_-4px_rgba(244,63,94,0.4),inset_0_-10px_20px_-6px_rgba(99,102,241,0.4),0_24px_48px_-12px_rgba(15,23,42,0.42)]"
            />
            {/* Subtle optical crosshair & telemetry arc */}
            <div className="absolute inset-2 rounded-full border border-white/40" />
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/75 px-2 py-0.5 font-mono text-[9px] font-semibold whitespace-nowrap text-white">
              LIQUID LENS · 点击生波纹
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
