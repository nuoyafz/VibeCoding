export type PromptCategory =
  | 'motion'
  | 'micro'
  | 'visual'
  | 'atmosphere'
  | 'typography'

export interface PromptItem {
  id: string
  name: string
  enName: string
  category: PromptCategory
  tagline: string
  constraints: string[]
  prompt: string
  beforeLabel?: string
  afterLabel?: string
  beforeHtml: string
  afterHtml: string
  css?: string
  js?: string
  previewCode: string
  source?: 'builtin' | 'remote' | 'custom'
  featured?: boolean
}

export interface PromptTemplate {
  id: string
  title: string
  subtitle: string
  badge: string
  usedTerms: string[]
  prompt: string
}

export interface RemoteRegistryPayload {
  version: string
  updatedAt?: string
  items: PromptItem[]
}

export const CATEGORY_META: Record<
  PromptCategory,
  { label: string; shortLabel: string; description: string }
> = {
  motion: {
    label: '滚动与空间动效',
    shortLabel: '动效词库',
    description: '控制入场节奏、滚动叙事与空间过渡的交互关键词',
  },
  micro: {
    label: '微交互与物理手感',
    shortLabel: '微交互',
    description: '让按钮、卡片与表单产生真实物理回弹与跟手反馈的细节',
  },
  visual: {
    label: '表面材质与光影细节',
    shortLabel: '视觉细节',
    description: '拉开廉价模板与高级官网差距的圆角、描边、层次与光学质感',
  },
  atmosphere: {
    label: '背景氛围与特效',
    shortLabel: '氛围特效',
    description: '克制而不喧宾夺主的光束、网格遮罩、扫光与环境光阴影',
  },
  typography: {
    label: '排版与现代布局',
    shortLabel: '排版布局',
    description: '提升信息呼吸感、数字防抖动与现代网格秩序的排版技巧',
  },
}
