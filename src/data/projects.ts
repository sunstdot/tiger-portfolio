import lightMoment1 from '../assets/projects/lightmoment.png'
import lightMoment2 from '../assets/projects/lightmoment-2.png'
import lightMoment3 from '../assets/projects/lightmoment-3.png'
import signalForge1 from '../assets/projects/signalforge.png'
import signalForge2 from '../assets/projects/signalforge-2.png'
import signalForge3 from '../assets/projects/signalforge-3.png'
import topDown1 from '../assets/projects/topdown.jpg'
import topDown2 from '../assets/projects/topdown-2.jpg'
import topDown3 from '../assets/projects/topdown-3.jpg'

export type ProjectCategory = 'tool' | 'app' | 'web'
export type ProjectVisual = 'desktop' | 'phone' | 'web'

export interface ProjectSlide {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  index: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  status: string
  lead: string
  description: string
  features: string[]
  note?: string
  pending?: string
  links: ProjectLink[]
  visual: ProjectVisual
  figLabel: string
  slides: ProjectSlide[]
}

export interface ProjectFilter {
  id: 'all' | ProjectCategory
  label: string
}

export const filters: ProjectFilter[] = [
  { id: 'all', label: '全部' },
  { id: 'tool', label: '小工具' },
  { id: 'app', label: 'APP' },
  { id: 'web', label: 'Web' },
]

export const projects: Project[] = [
  {
    id: 'signalforge',
    index: '01',
    title: 'SignalForge',
    category: 'tool',
    categoryLabel: 'AI 情报工具',
    status: '在线 · 开源',
    lead: '从刷到消息，到看懂变化。',
    description:
      '把近 7 天的 AI 投融资、模型发布和产品动态整理成可核对的情报。保留来源、区分确认状态，再从分散的信息里提炼趋势信号——少花时间找资料，多一点依据做判断。',
    features: [
      '融资、模型、产品三张表，金额与估值分开呈现',
      '中文速读、分类检索，也能带着上下文继续对话',
      '支持论文精读，趋势信号附带证据与边界',
    ],
    links: [
      {
        label: '阅读产品介绍',
        href: 'https://zhuanlan.zhihu.com/p/2108679720183321630',
      },
      {
        label: '查看开源项目',
        href: 'https://github.com/sunstdot/signalforge-dsh',
      },
    ],
    visual: 'desktop',
    figLabel: 'DESKTOP APP',
    slides: [
      {
        src: signalForge1,
        alt: 'SignalForge：AI 投融资情报报告，按来源展示融资、模型和产品变化',
        caption: '情报报告界面',
        width: 862,
        height: 1393,
      },
      {
        src: signalForge2,
        alt: 'SignalForge：AI 新产品列表，展示中文速读、关注原因和继续对话入口',
        caption: 'AI 新产品速读',
        width: 866,
        height: 1391,
      },
      {
        src: signalForge3,
        alt: 'SignalForge：全部情报界面，按类别浏览并搜索资讯、仓库和产品',
        caption: '全部情报检索',
        width: 869,
        height: 1386,
      },
    ],
  },
  {
    id: 'lightmoment',
    index: '02',
    title: '轻刻',
    category: 'app',
    categoryLabel: '体重管理 APP',
    status: '开发中',
    lead: '记录每一餐，看懂每天的热量收支。',
    description:
      '一款把饮食、运动和称重放进同一本日记的体重管理 APP。记录正餐、零食和饮料，查看每日摄入与消耗，再用近 7 天或 30 天的趋势对照自己的记录，让日常管理更有条理。',
    features: [
      '一餐可记多种食物，也支持拍照识别后校正食材',
      '汇总每日能量收支，查看体重与收支趋势',
      '手动记录可离线使用，AI 估算和食谱生成按需配置',
    ],
    note: '热量与消耗均为估算值。AI 功能需自行配置模型服务，可能产生第三方费用。',
    pending: '下载入口待补充',
    links: [],
    visual: 'phone',
    figLabel: 'MOBILE APP',
    slides: [
      {
        src: lightMoment1,
        alt: '轻刻：今日能量收支及饮食、运动和体重记录入口',
        caption: '今日手记',
        width: 450,
        height: 800,
      },
      {
        src: lightMoment2,
        alt: '轻刻：体重目标、每日运动安排和参考餐单',
        caption: '今日计划',
        width: 450,
        height: 800,
      },
      {
        src: lightMoment3,
        alt: '轻刻：近 7 天体重曲线及摄入与消耗趋势',
        caption: '体重趋势',
        width: 450,
        height: 800,
      },
    ],
  },
  {
    id: 'topdown',
    index: '03',
    title: 'TopDown Learning',
    category: 'web',
    categoryLabel: 'AI 学习产品',
    status: '开发中',
    lead: '把“想学会”，拆成下一步能做的事。',
    description:
      '从一本书和一个学习目标出发，生成可以逐步推进的行动计划。每一步把知识点、原书阅读位置、动手练习和自测放在一起；遇到抽象概念，还能配合交互图解和 AI 讲解继续理解。',
    features: [
      '行动步骤包含难度、预计用时和具体交付物',
      '增量微课、断点备忘与自测，帮助衔接每次学习',
      '概念图谱、交互演示和学习雷达，串起知识与延伸资料',
    ],
    pending: '公开访问入口待补充',
    links: [],
    visual: 'web',
    figLabel: 'WEB APP',
    slides: [
      {
        src: topDown1,
        alt: 'TopDown Learning：行动步骤、增量微课与学习雷达的三栏界面',
        caption: '学习主界面',
        width: 1728,
        height: 794,
      },
      {
        src: topDown2,
        alt: 'TopDown Learning：张量阶数与形状的 3D 交互演示',
        caption: '张量交互图解',
        width: 1728,
        height: 794,
      },
      {
        src: topDown3,
        alt: 'TopDown Learning：计算图展示前向数值和反向梯度流动',
        caption: '前向计算与梯度回流',
        width: 1728,
        height: 794,
      },
    ],
  },
]
