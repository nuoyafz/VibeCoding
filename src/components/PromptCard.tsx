import { memo, useState } from 'react'
import {
  Bookmark,
  Check,
  Code2,
  Copy,
  Sparkles,
  Cloud,
  Expand,
} from 'lucide-react'
import { toast } from 'sonner'
import { CATEGORY_META, type PromptItem } from '../types/prompt'
import { LiveSandbox } from './LiveSandbox'
import { cn, copyToClipboard } from '../lib/utils'

interface PromptCardProps {
  item: PromptItem
  isDark: boolean
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onExpand: (item: PromptItem) => void
}

export const PromptCard = memo(function PromptCard({
  item,
  isDark,
  isFavorite,
  onToggleFavorite,
  onExpand,
}: PromptCardProps) {
  const [activeTab, setActiveTab] = useState<'prompt' | 'code'>('prompt')
  const [copiedType, setCopiedType] = useState<'prompt' | 'code' | null>(null)

  const handleCopy = async (type: 'prompt' | 'code') => {
    const text = type === 'prompt' ? item.prompt : item.previewCode
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopiedType(type)
      toast.success(
        type === 'prompt'
          ? `已复制「${item.name}」AI 提示词`
          : `已复制「${item.name}」预览代码`
      )
      setTimeout(() => setCopiedType(null), 1600)
    } else {
      toast.error('复制失败，请手动选中复制')
    }
  }

  return (
    <article className="lg-card group relative flex flex-col rounded-3xl p-3 hover:-translate-y-0.5">
      {/* Header info */}
      <div className="flex items-start justify-between gap-3 px-1.5 pt-1 pb-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onExpand(item)}
              className="text-left text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
              title="点击放大查看高清对比预览"
            >
              {item.name}
            </button>
            <span className="lg-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-zinc-300">
              {item.enName}
            </span>
            {item.source && item.source !== 'builtin' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                <Cloud className="h-2.5 w-2.5" strokeWidth={1.75} />
                {item.source === 'remote' ? '远程扩展' : '自定义'}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
            {item.tagline}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onExpand(item)}
            className="lg-btn inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-300"
            title="放大看预览效果"
            aria-label="放大看预览效果"
          >
            <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => {
              onToggleFavorite(item.id)
              toast.success(
                isFavorite ? `已从收藏移除「${item.name}」` : `已收藏「${item.name}」`
              )
            }}
            className={cn(
              'lg-btn inline-flex h-8 w-8 items-center justify-center rounded-full',
              isFavorite
                ? 'text-indigo-600 dark:text-indigo-300'
                : 'text-slate-500 dark:text-zinc-400'
            )}
            title={isFavorite ? '取消收藏' : '加入收藏夹'}
            aria-label={isFavorite ? '取消收藏' : '加入收藏夹'}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              strokeWidth={1.75}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        </div>
      </div>

      {/* Constraints & Category Liquid Glass Pills */}
      <div className="mb-2.5 flex flex-wrap items-center gap-1.5 px-1.5">
        <span className="lg-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">
          {CATEGORY_META[item.category].shortLabel}
        </span>
        {item.constraints.map((tag) => (
          <span
            key={tag}
            className="lg-pill rounded-full px-2 py-0.5 text-[10px] text-slate-600 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Live Before/After Shadow DOM Sandbox */}
      <LiveSandbox
        beforeHtml={item.beforeHtml}
        afterHtml={item.afterHtml}
        beforeLabel={item.beforeLabel}
        afterLabel={item.afterLabel}
        css={item.css}
        js={item.js}
        isDark={isDark}
        title={item.name}
        onExpand={() => onExpand(item)}
      />

      {/* Prompt / Preview Code Liquid Glass Well */}
      <div className="lg-well mt-2.5 flex flex-1 flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/70 bg-white/40 px-3 py-1.5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="lg-pill inline-flex items-center gap-1 rounded-full p-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('prompt')}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors',
                activeTab === 'prompt'
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-indigo-500'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              )}
            >
              <Sparkles className="h-3 w-3" strokeWidth={1.75} />
              AI 提示词
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors',
                activeTab === 'code'
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-indigo-500'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              )}
            >
              <Code2 className="h-3 w-3" strokeWidth={1.75} />
              预览代码
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(activeTab)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all',
              copiedType === activeTab
                ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'lg-btn text-slate-800 dark:text-zinc-100'
            )}
          >
            {copiedType === activeTab ? (
              <>
                <Check className="h-3 w-3" strokeWidth={2} />
                已复制
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" strokeWidth={1.75} />
                {activeTab === 'prompt' ? '复制 Prompt' : '复制代码'}
              </>
            )}
          </button>
        </div>

        <div className="p-3.5">
          {activeTab === 'prompt' ? (
            <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
              {item.prompt}
            </p>
          ) : (
            <pre className="max-h-36 overflow-auto font-mono text-[11px] leading-relaxed text-slate-800 dark:text-indigo-200/90">
              <code>{item.previewCode}</code>
            </pre>
          )}
        </div>
      </div>
    </article>
  )
})
