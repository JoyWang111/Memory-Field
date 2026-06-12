# Cursor Prompt：个人摄影创作档案网站（纯框架版）

---

## 项目概述

请帮我搭建一个个人摄影创作档案网站的完整框架。

**当前阶段目标：**
- 搭建完整的页面结构与视觉布局
- 所有内容区域显示优雅的空状态（Empty State），而非 Mock 数据
- 每个模块预留清晰的上传/录入入口
- 网站现在没有任何内容，但访客和我都能看出每个区域的用途与气质

这不是传统摄影作品集，而是一座持续生长的个人档案馆，兼具：
**摄影画册（Photobook） × 创作笔记（Notebook） × 个人档案馆（Personal Archive）**

---

## 技术栈

- **框架**：Next.js 14（App Router）
- **样式**：Tailwind CSS + CSS Variables（在 globals.css 中定义）
- **字体**：next/font/google
- **图片**：next/image
- **语言**：TypeScript
- **不引入数据库**：数据结构预留好 TypeScript Interface，内容上传功能暂时用表单 UI 占位即可

---

## 视觉设计系统（严格遵守，不得修改）

### 色彩变量（在 `globals.css` 中定义）

```css
:root {
  --cream: #F5F0E8;
  --warm-beige: #EDE7D9;
  --brown-gray: #3D3530;
  --brown-light: #7A6E66;
  --sage: #8A9E8C;
  --sage-light: #B8C9B9;
  --terracotta: #C4714A;
  --off-white: #FDFAF5;
}
```

**全站背景**：`--cream`
**禁止**：纯黑 `#000`、纯白 `#fff`、蓝色系、科技感渐变

### 字体（用 next/font/google 引入）

```
Cormorant_Garamond  → 大标题、系列名称（weights: 300, 400, 500, italic）
EB_Garamond         → 引言、作品说明、长文（weights: 400, italic）
Inter               → 导航、标签、说明文字（weights: 300, 400, 500）
```

字阶：
- Hero 标题：`clamp(3rem, 8vw, 7rem)`，Cormorant Garamond 300
- 页面标题：`clamp(2rem, 4vw, 3.5rem)`，Cormorant Garamond 400
- 正文：`0.95rem`，Inter 300，`line-height: 1.8`
- 导航 / 标签：`0.78rem`，Inter 400，`letter-spacing: 0.12em`，全大写

### 留白规范

- Section 间距：`padding: 7rem 0`（最小）
- 内容最大宽度：`max-width: 1200px`，居中，横向 padding `clamp(1.5rem, 5vw, 4rem)`
- 大图展示宽度：全屏或 `max-width: 1400px`

### 动效规范（克制）

```css
/* 图片悬停 */
transition: transform 0.6s ease;
transform: scale(1.02);

/* 颜色过渡 */
transition: color 0.3s ease, background-color 0.3s ease;

/* 页面淡入 */
animation: fadeIn 0.8s ease;
```

禁止：复杂动画、视差滚动、粒子效果

---

## 全局布局组件

### Navbar（`components/layout/Navbar.tsx`）

```
位置：顶部固定，z-index: 50
背景：--cream，底部 1px 线条 --warm-beige
左侧：摄影师名字，Cormorant Garamond Italic，--brown-gray
右侧菜单：ARCHIVE · INSPIRATION · PHOTOGRAPHERS · NOTEBOOK
菜单文字：Inter，全大写，letter-spacing 宽，--brown-light
悬停：--brown-gray，无下划线，0.3s 过渡
移动端：汉堡菜单图标（3条细线），点击展开全屏覆盖菜单，背景 --cream
```

### Footer（`components/layout/Footer.tsx`）

```
背景：--warm-beige
内容：摄影师名字 · 年份（居中或左对齐）
字体：Inter 300，--brown-light，小号
极简，无多余信息
```

---

## 页面一：首页（`app/page.tsx`）

首页展示网站气质，即使没有内容也能传达风格。

### Hero Section

```
高度：100vh
背景：--warm-beige（无图片时的空状态背景）
布局：内容居中或左下角

空状态内容：
  ┌─────────────────────────────────────┐
  │                                     │
  │                                     │
  │   Zhang Wei                         │
  │   ────                              │
  │   用镜头记录城市的呼吸              │
  │   与被遗忘的光线                    │
  │                                     │
  │   [↑ 点击上传封面图片]              │
  │                                     │
  └─────────────────────────────────────┘

"点击上传封面图片" 用极细虚线边框 + --brown-light 文字表示，
hover 时显示上传图标，点击打开文件选择器（UI 层面，暂不实现真实上传逻辑）
```

### Featured Series（精选系列区块）

```
Section 标签：FEATURED SERIES（全大写，--sage，Inter，letter-spacing 宽）

空状态：
  ┌──────────────────────────────────────┐
  │  ┌─────────────┐   ┌──────────────┐ │
  │  │             │   │              │ │
  │  │  [+ 添加    │   │  [+ 添加     │ │
  │  │   系列]     │   │   系列]      │ │
  │  │             │   │              │ │
  │  └─────────────┘   └──────────────┘ │
  │                                      │
  │  还没有系列作品                       │
  │  从 Archive 开始上传你的第一组照片    │
  │  → 前往 Archive                      │
  └──────────────────────────────────────┘

虚线卡片 + 中心加号图标，hover 变为 --sage 色
```

### Currently Thinking（当前思考）

```
Section 标签：CURRENTLY THINKING

空状态：
  ┌──────────────────────────────────────┐
  │                                      │
  │   你现在在思考什么？                  │
  │   记录你当下关注的主题               │
  │                                      │
  │   [+ 添加主题标签]                   │
  │                                      │
  └──────────────────────────────────────┘

点击 "+ 添加主题标签" 展开一个简单 inline 输入框，输入后以标签形式展示
标签样式：细边框，Cormorant Garamond，--brown-gray，hover 背景 --sage-light
```

### Inspiration Fragments（灵感碎片）

```
Section 标签：RECENT INSPIRATION

空状态：
  ┌──────────────────────────────────────┐
  │                                      │
  │   你的灵感碎片会出现在这里           │
  │                                      │
  │   [+ 前往收藏第一条灵感]             │
  │                                      │
  └──────────────────────────────────────┘
```

---

## 页面二：Archive（`app/archive/page.tsx`）

```
页面标题区：
  - 大号标题 "Archive"（Cormorant Garamond）
  - 副标题："系列作品存档" 或 "0 个系列 · 0 张照片"（空状态时）

新建系列按钮：
  - 样式：细边框，--sage 色，右上角或标题旁
  - 文字："+ 新建系列"
  - 点击跳转至 /archive/new 创建页面

空状态区域：
  ┌──────────────────────────────────────┐
  │                                      │
  │         没有系列作品                 │
  │                                      │
  │   开始创建你的第一个摄影系列         │
  │   每个系列是一组有关联的照片         │
  │                                      │
  │         [+ 创建第一个系列]           │
  │                                      │
  └──────────────────────────────────────┘
  
  EB Garamond Italic，--brown-light，居中，大量留白
```

---

## 页面三：新建系列（`app/archive/new/page.tsx`）

这是最重要的内容录入页面，设计要精致。

```
页面标题："创建新系列"（Cormorant Garamond）

表单布局（宽松，大留白）：

  ① 系列封面图上传区
     ┌───────────────────────────────────┐
     │                                   │
     │        点击或拖拽上传封面图        │
     │        建议比例 3:2 或 4:5        │
     │                                   │
     └───────────────────────────────────┘
     虚线边框，hover 虚线变实线 --sage，内有上传图标

  ② 系列标题
     标签："Series Title"（全大写，小号，--brown-light）
     输入框：无边框，底部细线，Cormorant Garamond，大号
     
  ③ 系列简介
     标签："Description"
     文本域：无边框，底部细线，Inter Light，多行

  ④ 照片上传区
     标签："Photographs"
     上传区：虚线边框，支持多张上传
     上传后以网格缩略图预览
     每张图片可点击编辑：添加标题 + 说明文字
     
  ⑤ 操作按钮
     [保存草稿]    [发布系列]
     样式：左侧 ghost 按钮，右侧 --sage 背景实心按钮

注意：这是纯 UI 框架，表单提交逻辑暂不实现，按钮点击后 console.log 即可
```

---

## 页面四：Inspiration（`app/inspiration/page.tsx`）

```
页面标题区：
  - 大号标题 "Inspiration"
  - 录入按钮："+ 添加灵感"（右上角）

分类导航：
  - PHOTOGRAPHY · CINEMA · ART · DESIGN · OBSERVATION
  - 样式：文字标签，点击时 --sage 色 + 细下划线
  - 全部（All）为默认选中

内容区（空状态）：
  ┌──────────────────────────────────────┐
  │                                      │
  │   开始收集让你心动的画面             │
  │   摄影、电影、艺术、生活观察         │
  │   都是创作的养分                     │
  │                                      │
  │         [+ 添加第一条灵感]           │
  │                                      │
  └──────────────────────────────────────┘
```

### 添加灵感侧滑面板（Drawer / Sheet）

```
点击"+ 添加灵感"从右侧滑出面板（不跳转新页面）

面板内容：
  ① 图片上传（拖拽区）
  ② 标题输入（底部线条样式）
  ③ 分类选择（PHOTOGRAPHY / CINEMA / ART / DESIGN / OBSERVATION，单选标签）
  ④ 标签输入（输入后按 Enter 添加，展示为可删除的小标签）
  ⑤ 笔记（多行文本框，EB Garamond）
  ⑥ [保存] 按钮

面板背景：--off-white，右侧无边框，左侧 1px --warm-beige
```

---

## 页面五：Photographers（`app/photographers/page.tsx`）

```
页面标题区：
  - 大号标题 "Photographers"
  - 副标题："摄影师图鉴"
  - 录入按钮："+ 添加摄影师"

空状态：
  ┌──────────────────────────────────────┐
  │                                      │
  │   记录那些影响你的摄影师             │
  │   建立你自己的摄影学习体系           │
  │                                      │
  │      [+ 添加第一位摄影师]            │
  │                                      │
  └──────────────────────────────────────┘
```

### 添加摄影师页面（`app/photographers/new/page.tsx`）

```
表单字段：
  ① 摄影师姓名（大号 Cormorant Garamond 输入框）
  ② 头像 / 代表作上传（正方形或 4:5 比例）
  ③ 风格标签（可添加多个，如"Color Street" "Abstract"）
  ④ 基础介绍（多行文本）
  ⑤ 我的理解（多行文本，EB Garamond 风格）
  ⑥ 值得学习的特点（逐条添加，列表形式，点击"+ 添加一条"）
  ⑦ 代表作参考图上传（多图）
  ⑧ [保存] 按钮
```

---

## 页面六：Notebook（`app/notebook/page.tsx`）

```
页面标题区：
  - 大号标题 "Notebook"
  - 副标题："项目策划与思考"
  - 录入按钮："+ 新建项目"

空状态：
  ┌──────────────────────────────────────┐
  │                                      │
  │   在这里记录创作项目从想法到落地     │
  │   的完整过程                         │
  │                                      │
  │      [+ 开始第一个项目]              │
  │                                      │
  └──────────────────────────────────────┘
```

### 新建项目页面（`app/notebook/new/page.tsx`）

```
表单字段（分区块，宽松排列）：

  [基础信息]
  ① 项目名称（大号输入框）
  ② 创作动机（多行文本，"为什么想做这个项目？"）

  [观察与洞察]
  ③ 长文文本域（EB Garamond，大行距）

  [参考资料]
  ④ 逐条添加链接 + 备注（点击"+ 添加参考"）

  [Moodboard]
  ⑤ 多图上传，网格展示

  [拍摄计划]
  ⑥ 逐条添加（点击"+ 添加计划"）

  [进度]
  ⑦ 状态选择：构思中 / 进行中 / 已完成
  ⑧ 时间线条目（点击"+ 记录进展"）

  [关联作品]
  ⑨ 选择关联的 Archive 系列（下拉选择，暂时为空列表）

  [操作]
  [保存草稿]    [发布项目]
```

---

## 组件结构

```
components/
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── ui/
│   ├── EmptyState.tsx       # 通用空状态组件（icon + 标题 + 描述 + CTA按钮）
│   ├── UploadZone.tsx       # 通用拖拽上传区域（纯 UI，无实际上传逻辑）
│   ├── TagInput.tsx         # 标签输入组件（输入 + Enter 添加 + 删除）
│   ├── SectionLabel.tsx     # 小节标签（全大写，--sage，letter-spacing 宽）
│   ├── FormField.tsx        # 表单字段（标签 + 底部线条输入框）
│   └── DrawerPanel.tsx      # 右侧滑出面板（通用）
├── home/
│   ├── HeroSection.tsx
│   ├── FeaturedSeries.tsx
│   ├── CurrentlyThinking.tsx
│   └── InspirationFragments.tsx
└── archive/
    └── SeriesForm.tsx       # 新建系列表单
```

---

## TypeScript 数据类型（预先定义，暂不填充数据）

在 `types/index.ts` 中定义：

```typescript
export interface PhotoSeries {
  id: string
  slug: string
  title: string
  coverImage?: string
  description?: string
  photos: Photo[]
  year: string
  featured: boolean
  createdAt: string
}

export interface Photo {
  id: string
  src: string
  title?: string
  caption?: string
}

export interface InspirationItem {
  id: string
  title: string
  image: string
  category: 'Photography' | 'Cinema' | 'Art' | 'Design' | 'Observation'
  tags: string[]
  note?: string
  createdAt: string
}

export interface Photographer {
  id: string
  slug: string
  name: string
  avatar?: string
  styleTags: string[]
  introduction?: string
  myUnderstanding?: string
  learningPoints: string[]
  referenceImages: string[]
}

export interface NotebookProject {
  id: string
  slug: string
  title: string
  motivation?: string
  observations?: string
  status: 'drafting' | 'in-progress' | 'completed'
  moodboard: string[]
  shootingPlan: string[]
  progress: ProgressEntry[]
  relatedSeries: string[]
  createdAt: string
}

export interface ProgressEntry {
  id: string
  date: string
  note: string
}
```

---

## 空状态设计原则

所有空状态遵循以下规范，不得显示错误感的界面：

1. **文案**：EB Garamond Italic，--brown-light，居中，温柔引导性语气
2. **图标**：极简线条图标（可用 lucide-react），--sage 色，小尺寸
3. **CTA 按钮**：细边框，hover 背景 --sage-light，Cormorant Garamond
4. **留白**：大量垂直 padding，至少 `py-24`

```tsx
// EmptyState 组件示例用法
<EmptyState
  icon={<Camera />}
  title="还没有系列作品"
  description="每个系列是一组有关联的照片，从这里开始记录你的第一个摄影项目。"
  action={{ label: "+ 创建第一个系列", href: "/archive/new" }}
/>
```

---

## 上传区域设计规范（UploadZone 组件）

```
默认状态：
  - 虚线边框（1.5px，--warm-beige 加深一点）
  - 背景：--warm-beige，透明度 50%
  - 中心：上传图标（--brown-light） + "点击或拖拽上传" 文字

Hover 状态：
  - 虚线变实线
  - 边框色变为 --sage
  - 背景略微加深

拖拽激活状态：
  - 边框 --sage，实线
  - 背景 --sage-light，透明度 30%

上传后预览：
  - 图片以圆角缩略图展示
  - 右上角 × 删除按钮
  - 多图时以 grid 排列

注意：实际文件上传逻辑不需要实现，onChange 回调 console.log 文件信息即可
```

---

## 响应式规范

```
移动端（< 768px）：
  - 单列布局
  - 导航折叠为汉堡菜单
  - 上传区域全宽
  - 表单字段全宽，垂直排列

平板（768px - 1024px）：
  - 部分两列布局
  - 侧滑面板宽度 80vw

桌面（> 1024px）：
  - 完整不对称布局
  - 侧滑面板宽度 480px
```

---

## 开发顺序

请严格按以下顺序构建，每步完成后告知我：

**Step 1**：项目初始化
- 创建 Next.js 14 项目
- 配置 Tailwind CSS
- 在 `globals.css` 定义所有 CSS 变量
- 引入三套字体
- 创建 `types/index.ts`

**Step 2**：全局布局
- 创建 `Navbar.tsx`（含移动端汉堡菜单）
- 创建 `Footer.tsx`
- 创建 `app/layout.tsx` 全局布局

**Step 3**：通用 UI 组件
- `EmptyState.tsx`
- `UploadZone.tsx`
- `SectionLabel.tsx`
- `TagInput.tsx`

**Step 4**：首页（完整四个区块）

**Step 5**：Archive 页面 + 新建系列页面

**Step 6**：Inspiration 页面（含侧滑面板）

**Step 7**：Photographers 页面 + 添加摄影师页面

**Step 8**：Notebook 页面 + 新建项目页面

---

**现在请从 Step 1 开始。**
