import { useEffect, useRef, useState } from 'react'
import {
  Sparkles,
  Move,
  Eye,
  SlidersHorizontal,
  Copy,
  Check,
  RotateCcw,
  Palette,
  Maximize2,
  Minimize2,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn, copyToClipboard } from '../lib/utils'

export interface LiquidGlassInstance {
  params: Record<string, number>
  setParams: (opts: Record<string, unknown>) => LiquidGlassInstance
  usePreset: (name: string) => LiquidGlassInstance
  setBackground: (
    bg: HTMLImageElement | HTMLCanvasElement | ((w: number, h: number) => HTMLCanvasElement) | null
  ) => LiquidGlassInstance
  setView: (view: string) => LiquidGlassInstance
  setPaused?: (paused: boolean) => LiquidGlassInstance
  pose: (x: number, y: number) => LiquidGlassInstance
  destroy: () => void
}

declare global {
  interface Window {
    LiquidGlass?: {
      create: (canvas: HTMLCanvasElement, opts?: Record<string, unknown>) => LiquidGlassInstance
      studioBackdrop: (w: number, h: number) => HTMLCanvasElement
      defaults: Record<string, unknown>
      presets: Record<string, Record<string, number>>
    }
  }
}

const PRESETS = [
  { id: 'capsule', label: '标准胶囊' },
  { id: 'lens', label: '放大透镜' },
  { id: 'icon', label: '圆角图标' },
  { id: 'button', label: '胶囊按钮' },
  { id: 'bar', label: '导航长条' },
] as const

const CAPSULE_DEFAULTS = {
  width: 0.88,
  height: 0.3,
  radius: 0.3,
  rim: 0.13,
  lift: 0.135,
  dome: 0.05,
  thickness: 0.1,
}

const VIEWS = [
  { id: 'real', label: '真实光学' },
  { id: 'refract', label: '纯折射' },
  { id: 'dispersion', label: '彩虹色散' },
  { id: 'specular', label: '菲涅尔高光' },
  { id: 'normal', label: '法线图' },
  { id: 'height', label: '高度图' },
  { id: 'shadow', label: '阴影焦散' },
] as const

const BACKDROPS = [
  { id: 'official', label: '原版影棚台面' },
  { id: 'vibe-white', label: '纯白画廊 · 词库排版' },
] as const

type BackdropId = (typeof BACKDROPS)[number]['id']

interface GlassParams {
  thickness: number
  dispersion: number
  dome: number
  roughness: number
  waist: number
}

const DEFAULT_PARAMS: GlassParams = {
  thickness: 0.1,
  dispersion: 1.0,
  dome: 0.05,
  roughness: 0,
  waist: 0,
}

/**
 * Matches liquid-glass.js upload(src) signature: src(2048, 1024) -> HTMLCanvasElement
 */
function createVibeWhiteCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!

  const grad = g.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, '#f4f6fa')
  grad.addColorStop(0.48, '#e6ebf2')
  grad.addColorStop(1, '#d5dde8')
  g.fillStyle = grad
  g.fillRect(0, 0, w, h)

  const vg = g.createRadialGradient(w * 0.5, h * 0.44, h * 0.1, w * 0.5, h * 0.46, h)
  vg.addColorStop(0, 'rgba(255,255,255,0.62)')
  vg.addColorStop(0.45, 'rgba(255,255,255,0)')
  vg.addColorStop(1, 'rgba(74,90,114,0.28)')
  g.fillStyle = vg
  g.fillRect(0, 0, w, h)

  g.strokeStyle = 'rgba(24,32,44,0.055)'
  g.lineWidth = 2
  const step = Math.max(32, Math.round(w / 32))
  for (let x = 0; x <= w; x += step) {
    g.beginPath()
    g.moveTo(x, 0)
    g.lineTo(x, h)
    g.stroke()
  }
  for (let y = 0; y <= h; y += step) {
    g.beginPath()
    g.moveTo(0, y)
    g.lineTo(w, y)
    g.stroke()
  }

  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillStyle = '#141923'
  g.font = `800 ${Math.round(h * 0.18)}px Georgia, "Times New Roman", serif`
  g.fillText('VIBE', w * 0.46, h * 0.29)
  g.fillText('GLASS', w * 0.46, h * 0.48)
  g.font = `700 ${Math.round(h * 0.13)}px "PingFang SC","Microsoft YaHei",sans-serif`
  g.fillText('液态玻璃工坊', w * 0.46, h * 0.65)
  g.fillStyle = '#526071'
  g.font = `400 ${Math.round(h * 0.033)}px system-ui,"PingFang SC",sans-serif`
  g.fillText('拖动液态玻璃划过文字与色块 · 边缘弯折、彩虹色散与焦散亮斑实时运算', w * 0.46, h * 0.75)

  const cols = ['#ff5b5b', '#ffb45b', '#ffe45b', '#5bff9c', '#5bd8ff', '#7b6bff', '#ff6bde']
  g.globalAlpha = 0.92
  for (let i = 0; i < cols.length; i++) {
    g.fillStyle = cols[i]
    const bx = w * 0.76 + (i % 2) * (w * 0.062)
    const by = h * 0.15 + Math.floor(i / 2) * (h * 0.125)
    g.beginPath()
    if (g.roundRect) g.roundRect(bx, by, w * 0.046, w * 0.046, w * 0.012)
    else g.rect(bx, by, w * 0.046, w * 0.046)
    g.fill()
  }
  g.globalAlpha = 1
  return c
}

export function LiquidGlassShowcase() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glassRef = useRef<LiquidGlassInstance | null>(null)
  const [preset, setPreset] = useState<string>('capsule')
  const [view, setView] = useState<string>('real')
  const [backdrop, setBackdrop] = useState<BackdropId>('official')
  const [params, setParams] = useState<GlassParams>(DEFAULT_PARAMS)
  const [showSliders, setShowSliders] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    let cancelled = false
    let observer: IntersectionObserver | null = null

    const init = () => {
      if (cancelled) return
      const canvas = canvasRef.current
      if (!canvas || !window.LiquidGlass) {
        setSupported(false)
        return
      }
      try {
        const instance = window.LiquidGlass.create(canvas, {
          waist: 0,
          rim: 0.13,
          dome: 0.05,
          background: null,
        })
        glassRef.current = instance
        setSupported(true)

        observer = new IntersectionObserver(
          (entries) => {
            instance.setPaused?.(!entries[0]?.isIntersecting)
          },
          { rootMargin: '100px 0px' }
        )
        observer.observe(canvas)
      } catch (err) {
        console.warn('[LiquidGlassShowcase]', err)
        setSupported(false)
      }
    }

    // Defer heavy 2048x1024 WebGL2 texture upload until after first UI paint
    const timer = window.setTimeout(init, 50)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      observer?.disconnect()
      glassRef.current?.destroy()
      glassRef.current = null
    }
  }, [expanded])

  // Escape exits fullscreen mode
  useEffect(() => {
    if (!expanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])

  const handlePreset = (id: string) => {
    setPreset(id)
    if (!glassRef.current) return
    if (id === 'capsule') {
      glassRef.current.setParams(CAPSULE_DEFAULTS)
    } else {
      glassRef.current.usePreset(id)
    }
    setParams((prev) => ({
      ...prev,
      dome: glassRef.current?.params.dome ?? prev.dome,
      thickness: glassRef.current?.params.thickness ?? prev.thickness,
    }))
  }

  const handleView = (id: string) => {
    setView(id)
    glassRef.current?.setView(id)
  }

  const handleBackdrop = (id: BackdropId) => {
    setBackdrop(id)
    if (!glassRef.current) return
    if (id === 'official') {
      glassRef.current.setBackground(null)
    } else {
      glassRef.current.setBackground(createVibeWhiteCanvas)
    }
  }

  const updateParam = <K extends keyof GlassParams>(key: K, value: number) => {
    setParams((prev) => {
      const next = { ...prev, [key]: value }
      glassRef.current?.setParams({ [key]: value })
      return next
    })
  }

  const handleReset = () => {
    setPreset('capsule')
    setView('real')
    setBackdrop('official')
    setParams(DEFAULT_PARAMS)
    if (glassRef.current) {
      glassRef.current.setParams({
        ...CAPSULE_DEFAULTS,
        ...DEFAULT_PARAMS,
      })
      glassRef.current.setView('real')
      glassRef.current.pose(0, 0)
      glassRef.current.setBackground(null)
    }
  }

  const handleCopyConfig = async () => {
    const snippet = `<script src="./liquid-glass.js"></script>
<script>
  const glass = LiquidGlass.create(document.getElementById('stage'), {
    waist: ${params.waist.toFixed(2)},
    rim: 0.13,
    dome: ${params.dome.toFixed(3)},
    thickness: ${params.thickness.toFixed(3)},
    dispersion: ${params.dispersion.toFixed(2)},
    roughness: ${params.roughness.toFixed(3)},
  });
  ${preset !== 'capsule' ? `glass.usePreset('${preset}');` : ''}
</script>`
    const ok = await copyToClipboard(snippet)
    if (ok) {
      setCopied(true)
      toast.success('已复制 yetai-boli 液态玻璃接入代码！')
      setTimeout(() => setCopied(false), 1600)
    }
  }

  const containerClass = expanded
    ? 'fixed inset-3 z-50 flex flex-col rounded-3xl p-3 lg-card sm:inset-6'
    : 'relative overflow-hidden rounded-3xl p-2.5 lg-card'

  return (
    <>
      {expanded && (
        <div
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-md"
        />
      )}

      <div className={containerClass}>
        {/* Top Studio Control Bar */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="lg-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3 w-3" strokeWidth={1.75} />
              yetai-boli · WebGL2 光学液态玻璃原版舞台
            </span>
            <span className="hidden items-center gap-1 text-xs text-slate-600 dark:text-zinc-400 md:inline-flex">
              <Move className="h-3.5 w-3.5" strokeWidth={1.75} />
              拖动玻璃 · 划过文字看折射、色散与焦散亮斑
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowSliders((s) => !s)}
              className={cn(
                'lg-btn inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium',
                showSliders
                  ? 'text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-700 dark:text-zinc-200'
              )}
            >
              <SlidersHorizontal className="h-3 w-3" strokeWidth={1.75} />
              光学参数
            </button>

            <button
              type="button"
              onClick={handleCopyConfig}
              className="lg-btn inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-slate-700 dark:text-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-600" strokeWidth={2} />
                  已复制代码
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" strokeWidth={1.75} />
                  复制接入代码
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="lg-btn inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300"
              title="重置默认胶囊"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="lg-btn-primary inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold"
              title={expanded ? '退出全屏' : '放大全屏玩液态玻璃'}
            >
              {expanded ? (
                <>
                  <Minimize2 className="h-3 w-3" strokeWidth={1.75} />
                  收起全屏
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3" strokeWidth={1.75} />
                  全屏放大体验
                </>
              )}
            </button>
          </div>
        </div>

        {/* Authentic Studio Backdrop WebGL2 Stage */}
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-2xl border border-white/80 bg-[#eceef1] shadow-inner dark:border-white/15',
            expanded ? 'min-h-0 flex-1' : 'h-[360px] sm:h-[440px]'
          )}
        >
          {supported ? (
            <canvas
              ref={canvasRef}
              className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
            />
          ) : (
            /* Studio-grade bright fallback matching demo.html #eceef1 when headless lacks WebGL2 */
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#dfe3e9] via-[#cfd5dd] to-[#bcc4cf] p-6 select-none">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(24,32,44,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,32,44,0.05)_1px,transparent_1px)] [background-size:36px_36px]" />
              <div className="pointer-events-none text-center">
                <div className="font-serif text-5xl font-extrabold tracking-tight text-[#1b212a] sm:text-6xl">
                  LIQUID GLASS
                </div>
                <div className="mt-1 text-3xl font-bold text-[#1b212a]">液态玻璃</div>
              </div>
              <div className="lg-btn relative z-10 mt-3 rounded-full px-10 py-4 text-xs font-semibold text-slate-700">
                拖动玻璃 · 划过文字看折射（本地桌面浏览器自动启用 WebGL2 实时光学）
              </div>
            </div>
          )}

          {/* Top-left Backdrop Switcher (demo.html .tip capsule style) */}
          {supported && (
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1 rounded-full border border-white/90 bg-white/68 p-1 shadow-sm backdrop-blur-md">
              <Palette className="ml-2 h-3 w-3 text-slate-500" strokeWidth={1.75} />
              {BACKDROPS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => handleBackdrop(bg.id)}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[11px] font-medium transition-all',
                    backdrop === bg.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-black/[0.06] hover:text-slate-900'
                  )}
                >
                  {bg.label}
                </button>
              ))}
            </div>
          )}

          {/* Bottom Floating Presets & Optical Views */}
          {supported && (
            <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/90 bg-white/68 p-1 shadow-sm backdrop-blur-md">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePreset(p.id)}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11px] font-medium transition-all',
                      preset === p.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-black/[0.06]'
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/90 bg-white/68 p-1 shadow-sm backdrop-blur-md">
                <Eye className="ml-1.5 h-3 w-3 text-slate-500" strokeWidth={1.75} />
                {VIEWS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleView(v.id)}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11px] font-medium transition-all',
                      view === v.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-black/[0.06]'
                    )}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Optical Sliders */}
        {supported && showSliders && (
          <div className="lg-well mt-2.5 grid grid-cols-2 gap-3 rounded-2xl p-3.5 sm:grid-cols-5">
            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-zinc-300">折射厚度</span>
                <span className="font-mono text-slate-500 tabular-nums">{params.thickness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.02}
                max={0.18}
                step={0.005}
                value={params.thickness}
                onChange={(e) => updateParam('thickness', Number(e.target.value))}
                className="h-1.5 w-full accent-indigo-600"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-zinc-300">彩虹色散</span>
                <span className="font-mono text-slate-500 tabular-nums">{params.dispersion.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={2.4}
                step={0.05}
                value={params.dispersion}
                onChange={(e) => updateParam('dispersion', Number(e.target.value))}
                className="h-1.5 w-full accent-indigo-600"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-zinc-300">平台凸度</span>
                <span className="font-mono text-slate-500 tabular-nums">{params.dome.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.18}
                step={0.005}
                value={params.dome}
                onChange={(e) => updateParam('dome', Number(e.target.value))}
                className="h-1.5 w-full accent-indigo-600"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-zinc-300">磨砂微粒</span>
                <span className="font-mono text-slate-500 tabular-nums">{params.roughness.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.02}
                step={0.001}
                value={params.roughness}
                onChange={(e) => updateParam('roughness', Number(e.target.value))}
                className="h-1.5 w-full accent-indigo-600"
              />
            </label>

            <label className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-zinc-300">液态捏腰</span>
                <span className="font-mono text-slate-500 tabular-nums">{params.waist.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.2}
                step={0.01}
                value={params.waist}
                onChange={(e) => updateParam('waist', Number(e.target.value))}
                className="h-1.5 w-full accent-indigo-600"
              />
            </label>
          </div>
        )}
      </div>
    </>
  )
}
