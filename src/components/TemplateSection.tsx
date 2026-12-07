import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Copy, FileCode2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { PROMPT_TEMPLATES } from '../data'
import { cn, copyToClipboard } from '../lib/utils'

export function TemplateSection() {
  const [selectedId, setSelectedId] = useState(PROMPT_TEMPLATES[0].id)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const current =
    PROMPT_TEMPLATES.find((t) => t.id === selectedId) ?? PROMPT_TEMPLATES[0]

  const handleCopy = async () => {
    const ok = await copyToClipboard(current.prompt)
    if (ok) {
      setCopiedId(current.id)
      toast.success(`已一键复制「${current.title}」完整 Prompt`)
      setTimeout(() => setCopiedId(null), 1800)
    } else {
      toast.error('复制失败，请手动复制')
    }
  }

  return (
    <section
      id="section-templates"
      className="scroll-mt-20 border-t border-white/70 py-16 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="lg-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <FileCode2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              成品模板 Prompt 区
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-3xl">
              5 套开箱即用的完整网页提示词
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
              已按「视觉规范 + 动效节奏 + 性能约束」编排好，一键复制直接贴进 Cursor / V0 / Bolt。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Liquid Glass selector cards */}
          <div className="flex flex-col gap-2.5 lg:col-span-4">
            {PROMPT_TEMPLATES.map((tpl) => {
              const active = tpl.id === current.id
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedId(tpl.id)}
                  className={cn(
                    'lg-card group relative rounded-2xl p-4 text-left active:scale-[0.99]',
                    active && 'ring-2 ring-indigo-500/45'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="lg-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-zinc-300">
                      {tpl.badge}
                    </span>
                    {active && (
                      <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-bold text-slate-900 dark:text-zinc-100">
                    {tpl.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    {tpl.subtitle}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right Liquid Glass Prompt Viewer */}
          <div className="lg:col-span-8">
            <div className="lg-card flex h-full flex-col rounded-3xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 py-1.5">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                    {current.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {current.usedTerms.map((term) => (
                      <span
                        key={term}
                        className="lg-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="lg-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  {copiedId === current.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      已复制全部文本
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      一键复制完整 Prompt
                    </>
                  )}
                </button>
              </div>

              <div className="lg-well mt-3 flex-1 rounded-2xl p-4 sm:p-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.pre
                    key={current.id}
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-[13px]"
                  >
                    {current.prompt}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
