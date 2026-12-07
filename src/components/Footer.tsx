import { Sparkles, ArrowUp } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/75 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
          <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
          <span className="font-semibold text-slate-800 dark:text-zinc-200">
            Vibe Prompt 工坊
          </span>
          <span>·</span>
          <span>适用于 V0、Bolt、Cursor、Lovable 等 Vibe Coding 工具</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-zinc-400">
          <span>© {new Date().getFullYear()} Vibe Prompt Workshop</span>
          <a
            href="#"
            className="lg-btn inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium text-slate-700 dark:text-zinc-200"
          >
            <ArrowUp className="h-3 w-3" strokeWidth={1.75} />
            回到顶部
          </a>
        </div>
      </div>
    </footer>
  )
}
