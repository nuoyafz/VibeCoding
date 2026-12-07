import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Sparkles,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { CATEGORY_META, type PromptItem } from '../types/prompt'
import { LiveSandbox } from './LiveSandbox'
import { cn, copyToClipboard } from '../lib/utils'

interface PreviewLightboxModalProps {
  item: PromptItem | null
  isDark: boolean
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
}

function ModalLiquidGlassCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ok, setOk] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !window.LiquidGlass) {
      setOk(false)
      return
    }
    try {
      const g = window.LiquidGlass.create(canvas, {
        waist: 0,
        rim: 0.13,
        dome: 0.05,
        background: null,
      })
      return () => g.destroy()
    } catch {
      setOk(false)
    }
  }, [])

  if (!ok) return null

  return (
    <div className="mb-3 overflow-hidden rounded-2xl border border-white/85 bg-[#eceef1] shadow-sm">
      <div className="flex items-center justify-between border-b border-white/75 bg-white/60 px-3 py-1.5 text-[11px] font-medium text-slate-700 backdrop-blur-md">
        <span>✦ WebGL2 真实液态玻璃交互舞台（直接拖动胶囊划过文字看折射与色散）</span>
      </div>
      <div className="h-[300px] w-full sm:h-[360px]">
        <canvas
          ref={canvasRef}
          className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
        />
      </div>
    </div>
  )
}

export function PreviewLightboxModal({
  item,
  isDark,
  isFavorite,
  onToggleFavorite,
  onClose,
  onPrev,
  onNext,
}: PreviewLightboxModalProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  useEffect(() => {
    if (!item) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
      if (e.key === 'ArrowRight' && onNext) onNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose, onPrev, onNext])

  const handleCopy = async (type: 'prompt' | 'code') => {
    if (!item) return
    const ok = await copyToClipboard(type === 'prompt' ? item.prompt : item.previewCode)
    if (!ok) {
      toast.error('复制失败，请手动复制')
      return
    }
    if (type === 'prompt') {
      setCopiedPrompt(true)
      toast.success(`已复制「${item.name}」AI 提示词`)
      setTimeout(() => setCopiedPrompt(false), 1600)
    } else {
      setCopiedCode(true)
      toast.success(`已复制「${item.name}」实现代码`)
      setTimeout(() => setCopiedCode(false), 1600)
    }
  }

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          {/* Frosted Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md dark:bg-black/65"
          />

          {/* Liquid Glass Modal Dialog */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg-card lg-modal relative z-10 flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl p-4 sm:p-6"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="lg-pill rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    {CATEGORY_META[item.category].label}
                  </span>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-2xl">
                    {item.name}
                  </h2>
                  <span className="lg-pill rounded-full px-2.5 py-0.5 font-mono text-xs font-medium text-slate-600 dark:text-zinc-300">
                    {item.enName}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                  {item.tagline}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.constraints.map((c) => (
                    <span
                      key={c}
                      className="lg-pill rounded-full px-2.5 py-0.5 text-[11px] text-slate-600 dark:text-zinc-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Navigation + Favorite + Close */}
              <div className="flex items-center gap-1.5">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    className="lg-btn inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-medium text-slate-700 dark:text-zinc-200"
                    title="上一个词条 (←)"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="hidden sm:inline">上一个</span>
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="lg-btn inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-medium text-slate-700 dark:text-zinc-200"
                    title="下一个词条 (→)"
                  >
                    <span className="hidden sm:inline">下一个</span>
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onToggleFavorite(item.id)}
                  className={cn(
                    'lg-btn inline-flex h-9 w-9 items-center justify-center rounded-full',
                    isFavorite
                      ? 'text-indigo-600 dark:text-indigo-300'
                      : 'text-slate-600 dark:text-zinc-300'
                  )}
                  title={isFavorite ? '取消收藏' : '加入收藏'}
                >
                  <Bookmark
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    fill={isFavorite ? 'currentColor' : 'none'}
                  />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="lg-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 dark:text-zinc-200"
                  title="关闭 (ESC)"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Scrollable Body: Large Sandbox + Prompt & Code Side by Side */}
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
              {item.id === 'liquid-glass' && <ModalLiquidGlassCanvas />}

              <LiveSandbox
                beforeHtml={item.beforeHtml}
                afterHtml={item.afterHtml}
                beforeLabel={item.beforeLabel}
                afterLabel={item.afterLabel}
                css={item.css}
                js={item.js}
                isDark={isDark}
                title={item.name}
                large
              />

              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                {/* Prompt Box */}
                <div className="lg-well flex flex-col rounded-2xl p-4">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                      Vibe Coding 标准提示词（Prompt）
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('prompt')}
                      className="lg-btn-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                    >
                      {copiedPrompt ? (
                        <>
                          <Check className="h-3 w-3" strokeWidth={2} />
                          已复制 Prompt
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" strokeWidth={1.75} />
                          一键复制 Prompt
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-[13px]">
                    {item.prompt}
                  </p>
                </div>

                {/* Preview Code Box */}
                <div className="lg-well flex flex-col rounded-2xl p-4">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                      <Code2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                      核心实现代码（Preview Code）
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('code')}
                      className="lg-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-slate-800 dark:text-zinc-100"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" strokeWidth={2} />
                          已复制代码
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" strokeWidth={1.75} />
                          复制实现代码
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-44 overflow-auto font-mono text-[11px] leading-relaxed text-slate-800 dark:text-indigo-200/90">
                    <code>{item.previewCode}</code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
