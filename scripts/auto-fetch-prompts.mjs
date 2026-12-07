/**
 * Vibe Prompt 工坊 · 自动扩展词库采集/生成脚本模板
 *
 * 用法：
 *   1. 配置环境变量 OPENAI_API_KEY（或任意兼容 OpenAI 协议的接口 OPENAI_BASE_URL + OPENAI_MODEL）
 *   2. 运行：node scripts/auto-fetch-prompts.mjs "毛玻璃悬浮卡片, 光标尾迹粒子"
 *   3. 脚本会自动生成符合网站协议的词条（含 beforeHtml / afterHtml / css / previewCode / prompt）
 *      并去重追加到 public/registry.json，网站点击「扩展词库 → 立即同步」即可自动渲染！
 */

import fs from 'node:fs'
import path from 'node:path'

const REGISTRY_PATH = path.resolve(process.cwd(), 'public/registry.json')

const apiKey = process.env.OPENAI_API_KEY
const baseUrl = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
const topics = process.argv.slice(2).join(', ') || '光束扫过卡片, 流体悬浮导航'

async function main() {
  if (!apiKey) {
    console.log('未检测到 OPENAI_API_KEY，当前以示例模式输出协议说明：')
    console.log('请设置环境变量后运行：OPENAI_API_KEY=sk-xxx node scripts/auto-fetch-prompts.mjs "你想扩充的动效名称"')
    console.log('目标词库文件：', REGISTRY_PATH)
    return
  }

  const systemPrompt = `你是一位顶尖 Design Engineer（精通 Framer Motion、Tailwind CSS 与现代网页视觉质感）。
请根据用户给定的网页动效/视觉细节主题，输出严格合法的 JSON 数组（不要 markdown 包裹），每个对象必须包含：
- id (kebab-case 英文唯一标识)
- name (中文名称)
- enName (英文专业术语)
- category ("motion" | "micro" | "visual" | "atmosphere" | "typography")
- tagline (一句话原理说明)
- constraints (3个简短性能/审美约束数组)
- prompt (可直接发给 Cursor/V0/Bolt 的高质量 Vibe Coding 提示词)
- beforeLabel (简短普通版标签)
- afterLabel (简短高级版标签)
- beforeHtml (普通默认写法的轻量 HTML)
- afterHtml (高级质感写法的轻量 HTML)
- css (沙盒内样式与 keyframes，可使用 var(--surface)、var(--border)、var(--fg)、var(--muted)、var(--accent))
- js (可选轻量交互原生 JS)
- previewCode (给开发者复制的精炼 React/Tailwind/CSS 核心代码)`

  console.log(`正在调用 ${model} 生成新词条：${topics} ...`)

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `请为以下主题生成高质量词条：${topics}` },
      ],
    }),
  })

  if (!res.ok) {
    throw new Error(`API 请求失败：HTTP ${res.status} ${await res.text()}`)
  }

  const json = await res.json()
  const content = json.choices?.[0]?.message?.content?.trim() || '[]'
  const cleaned = content.replace(/^```json\s*/i, '').replace(/```$/, '').trim()
  const newItems = JSON.parse(cleaned)

  const current = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf-8'))
  const existingMap = new Map(current.items.map((i) => [i.id, i]))
  for (const item of newItems) {
    if (item?.id && item?.name && item?.beforeHtml && item?.afterHtml) {
      existingMap.set(item.id, item)
    }
  }

  const updated = {
    version: current.version || '1.0.0',
    updatedAt: new Date().toISOString(),
    items: Array.from(existingMap.values()),
  }

  fs.writeFileSync(REGISTRY_PATH, JSON.stringify(updated, null, 2), 'utf-8')
  console.log(`成功写入 ${newItems.length} 条新词库！当前远程词库总计 ${updated.items.length} 条。`)
}

main().catch((err) => {
  console.error('[auto-fetch-prompts] 失败:', err)
  process.exit(1)
})
