# Cursor Prompt：Still Notes V2 迭代 —— 权限系统与内容展示逻辑优化

---

## ⚠️ 重要前提：本次迭代的边界

**本次迭代只调整逻辑层，不调整视觉层。**

在开始任何修改前，请先阅读现有代码中的：
- `globals.css`（色彩变量、字体定义）
- `components/layout/`（Navbar、Footer）
- `components/ui/`（已有的 UI 组件，如 EmptyState、SectionLabel、TagInput 等）

**以下内容严格保持不变，禁止修改：**

- 色彩变量（`--cream` `--warm-beige` `--brown-gray` `--brown-light` `--sage` `--sage-light` `--terracotta` `--off-white`）
- 字体系统（Cormorant Garamond / EB Garamond / Inter 及其字阶规范）
- 首页视觉设计与排版结构（Hero / Featured Series / Currently Thinking / Inspiration Fragments）
- Inspiration 模块的视觉与交互
- Photographers 模块的视觉与交互
- Notebook 页面整体视觉风格（仅新增字段，不改版式）
- 摄影画册式的留白、动效（图片 hover scale 1.02、0.6s ease 等）、不对称布局风格
- 导航栏结构与四个一级栏目（Archive / Inspiration / Photographers / Notebook）

**新增的所有 UI 元素（按钮、标签、弹窗、表单）必须复用现有的设计语言**：相同的字体、相同的色彩变量、相同的留白与动效节奏，做到"看起来像是从一开始就在那里"，而不是后加的功能模块。

---

## 一、本次迭代目标

在不改变现有视觉与交互风格的前提下，优化以下内容：

1. 作品集（Series）的访客浏览逻辑：点击后进入"详情页"而非"编辑页"
2. 新增管理员密码验证机制，控制编辑权限
3. Notebook 项目新增公开/私密可见性设置
4. 作品集新增点赞功能
5. 作品集新增浏览量统计

---

## 二、作品集模块：详情页与编辑入口分离

### 当前问题

首页点击系列卡片后，直接进入了编辑页面（`/archive/[slug]/edit` 或类似路径），访客不应该看到这个页面。

### 修改方案

#### 路由调整

```
访客点击系列卡片 → /archive/[slug]            （详情页，所有人可见）
管理员点击编辑按钮 → /archive/[slug]/edit       （编辑页，仅管理员可访问）
```

如果当前 `/archive/[slug]` 本身就是编辑页，请将其拆分为：
- `/archive/[slug]` → 新建为详情页（展示用）
- `/archive/[slug]/edit` → 原编辑页面整体移动到此路径，逻辑不变，仅路径调整

#### 详情页结构（`/archive/[slug]/page.tsx`）

沿用第一版"系列详情页"的摄影画册式布局，结构如下：

```
┌──────────────────────────────────────────┐
│  [系列封面 / 全屏首图]                     │
│                                            │
│  系列名称（Cormorant Garamond，大号）      │
│  系列简介（EB Garamond Italic）            │
│                                            │
├──────────────────────────────────────────┤
│                                            │
│  [全部作品图片 —— 画廊式排版]              │
│   - 单图全宽 / 双图并排 / 图文交替          │
│   - 每张图片可选标题 + 说明文字            │
│                                            │
├──────────────────────────────────────────┤
│                                            │
│  👁 1,284 Views      ♡ 128 Likes          │
│                                            │
│  [Edit]  ←—— 仅管理员可见                  │
│                                            │
└──────────────────────────────────────────┘
```

**Edit 按钮**：
- 样式：与现有按钮风格统一（细边框 ghost 按钮，Cormorant Garamond，hover 背景 `--sage-light`）
- 位置：页面底部，与浏览量/点赞同一区块，靠右或独立一行
- 点击跳转至 `/archive/[slug]/edit`
- **非管理员状态下该按钮不渲染（不是 disabled，是完全不存在于 DOM 中）**

---

## 三、管理员权限系统

### 验证机制

采用简单的前端密码验证 + 本地状态持久化方案（适合个人网站，无需后端用户系统）：

```
1. 密码以环境变量形式存储：NEXT_PUBLIC_ADMIN_PASSWORD（仅用于演示，
   后续可迁移为更安全的服务端验证）

2. 验证状态使用 React Context（AdminContext）+ localStorage 持久化
   - 验证成功后，将一个 token（如简单的布尔值或时间戳）存入 localStorage
   - 页面刷新后读取 localStorage 自动恢复管理员状态
   - 设置合理的过期时间（如 7 天）
```

### 入口设计

管理员入口需要克制、不打扰访客浏览体验，建议：

```
位置：Footer 右下角，一个极小的图标（如一个简单的圆点或锁形图标，
      lucide-react 的 Lock 图标，尺寸 14px，颜色 --brown-light，
      透明度较低，hover 时透明度恢复）

点击后：弹出一个居中的 Modal（不是 Drawer，因为这是一次性操作）

Modal 样式：
  - 背景 --off-white，圆角极小（与整体"克制"风格一致，避免圆润感）
  - 居中标题："Admin Access"（Cormorant Garamond）
  - 密码输入框：底部线条样式，与其他表单字段一致
  - [验证] 按钮：--sage 背景实心按钮
  - 错误提示：密码错误时，输入框下方显示小字提示，
    --terracotta 色，"密码不正确，请重试"
  - 遮罩层：半透明深色，点击外部关闭 Modal
```

### 管理员状态影响范围

验证成功后（即 `isAdmin === true`）：

| 内容 | 访客 | 管理员 |
|---|---|---|
| Archive 系列详情页的 Edit 按钮 | 不渲染 | 显示 |
| Archive 页面的"+ 新建系列"按钮 | 不渲染 | 显示 |
| `/archive/new`、`/archive/[slug]/edit` 路由 | 重定向至首页或显示"无权限"提示 | 正常访问 |
| Notebook 页面的"+ 新建项目"按钮 | 不渲染 | 显示 |
| Notebook 详情页的编辑/删除入口 | 不渲染 | 显示 |
| Notebook 中标记为 Private 的项目 | 不在列表中展示 | 正常展示，并有"Private"标识 |
| Personal Projects 管理入口（见下方说明） | 不渲染 | 显示 |
| Footer 的管理员入口图标 | 始终可见（用于登录） | 验证后可改为显示"已登录"小标识，点击可登出 |

**关于"无权限"提示页面**：

如果访客直接通过 URL 访问 `/archive/new` 或 `/archive/[slug]/edit`，应显示一个与整体风格一致的提示页：

```
┌──────────────────────────────────┐
│                                    │
│      此页面仅管理员可访问          │
│                                    │
│      [返回首页]                    │
│                                    │
└──────────────────────────────────┘

EB Garamond Italic，居中，大量留白，--brown-light
"返回首页"按钮样式与其他 ghost 按钮一致
```

### Personal Projects 管理入口

文档中提到"Personal Projects"即个人项目管理区域，对应的是 **Notebook 模块的项目创建/编辑/删除功能**。请确认：

- Notebook 页面的"+ 新建项目"按钮 → 仅管理员可见
- 每个项目详情页的"编辑"、"删除"按钮 → 仅管理员可见
- 普通访客在 Notebook 页面只能浏览 `Visibility: Public` 的项目，且只能查看，不能进行任何编辑操作

---

## 四、Notebook 模块：可见性设置

### 数据结构调整

在 `types/index.ts` 的 `NotebookProject` interface 中新增字段：

```typescript
export interface NotebookProject {
  // ...现有字段不变
  visibility: 'public' | 'private'
}
```

### 编辑页面新增字段

在 `/notebook/new` 和 `/notebook/[slug]/edit` 表单中新增一个字段区块：

```
[可见性设置]

  Visibility

  ○ Public    ○ Private

样式：
  - 与现有表单字段一致的标签样式（全大写小标签，--brown-light）
  - 单选按钮采用与"风格标签"或"分类选择"相同的视觉语言：
    细边框矩形标签，选中时背景变为 --sage-light，
    文字颜色 --brown-gray，Inter 字体
  - 默认选中 Public
```

### 列表页面逻辑

```
访客访问 /notebook：
  - 仅显示 visibility === 'public' 的项目

管理员访问 /notebook：
  - 显示全部项目
  - visibility === 'private' 的项目在列表卡片上增加一个小标识，
    样式：小号标签，文字 "Private"，--terracotta 色文字，
    细边框，置于卡片角落，不破坏整体卡片布局
```

### 详情页逻辑

```
若项目 visibility === 'private' 且当前用户非管理员：
  - 直接返回与 Archive 一致的"无权限"提示页，
    或重定向至 /notebook 列表页
```

---

## 五、点赞功能

### 展示位置

作品集详情页底部，与浏览量统计并排展示：

```
👁 1,284 Views      ♡ 128 Likes
```

### 交互逻辑

```
未点赞状态：♡ 128 Likes  （空心爱心图标，lucide-react 的 Heart）
已点赞状态：♥ 129 Likes  （实心爱心，--terracotta 填充色）

点击交互：
  - 点击空心爱心 → 立即变为实心，数字 +1（前端先行更新，optimistic UI）
  - 再次点击已点赞的爱心 → 取消点赞，恢复空心，数字 -1
  - 动效：点击时图标有一个轻微的缩放反馈
    （scale 1 → 1.2 → 1，0.3s ease，不要用弹跳/bounce 这种活泼风格，
    保持与整体"克制"气质一致）
```

### 数据存储与设备限制

由于当前项目无后端数据库，采用以下方案：

```
方案：localStorage 记录已点赞的系列 ID 列表

实现：
  - localStorage key: "liked_series"
  - value: string[]（系列 slug 数组）
  - 点赞时：将 slug 加入数组；取消点赞时：移除
  - 页面加载时：检查当前系列 slug 是否在数组中，决定初始状态
  - 点赞总数：存储在每个系列的数据对象中（如 series.json 中的 likes 字段），
    前端更新该数值并写入本地状态（注意：纯前端方案下，
    点赞数刷新页面后会重置为初始值，除非也持久化到 localStorage 或
    后续接入后端。请在代码中用注释标注此处为"演示性实现，
    后续需接入后端持久化"）

类型定义新增：
  PhotoSeries {
    // ...现有字段
    likes: number
    views: number
  }
```

---

## 六、浏览量统计

### 展示位置

作品集详情页底部，与点赞并排：

```
👁 1,284 Views      ♡ 128 Likes
```

### 实现逻辑

```
- 图标：lucide-react 的 Eye 图标，--brown-light 色，14-16px
- 数字：Inter 300，--brown-light，与图标同行对齐
- 增长逻辑：每次访问 /archive/[slug] 页面时，views + 1
  （同样标注为"演示性实现"，实际生产环境应在服务端统计，
  避免刷新页面即可无限增加）
- 不需要"同一设备仅计一次"的限制（与点赞不同，浏览量可重复累加）
```

---

## 七、底部互动区域整体布局

将点赞、浏览量、Edit 按钮整合为统一的底部区域，置于详情页画廊展示之后：

```
┌────────────────────────────────────────────┐
│  ─────────────────────────────────────────  │  ← 细线分割，--warm-beige
│                                              │
│   👁 1,284 Views     ♡ 128 Likes            │
│                                              │
│                              [Edit]          │  ← 仅管理员，右对齐
│                                              │
└────────────────────────────────────────────┘

布局：
  - 左侧：浏览量 + 点赞，横向排列，间距适中
  - 右侧（或下方移动端）：Edit 按钮（管理员可见时）
  - 移动端：垂直堆叠，居中对齐
  - 整体 padding 与其他 section 保持一致（上方 7rem 留白规范可适当缩小，
    因为这是页面收尾区域，建议 padding: 4rem 0）
```

---

## 八、组件清单（新增）

```
components/
├── admin/
│   ├── AdminContext.tsx       # 管理员状态 Context + localStorage 持久化
│   ├── AdminLoginModal.tsx     # 密码验证 Modal
│   ├── AdminGate.tsx           # 高阶组件/包装器，包裹仅管理员可见内容
│   └── NoPermissionPage.tsx    # "无权限"提示页面组件
├── archive/
│   ├── SeriesDetail.tsx        # 系列详情页主体（画廊展示）
│   ├── LikeButton.tsx          # 点赞按钮组件
│   └── ViewCounter.tsx         # 浏览量展示组件
└── notebook/
    └── VisibilityBadge.tsx     # "Private" 标识标签
```

---

## 九、实现注意事项

1. **不要破坏现有路由**：如果当前 `/archive/[slug]` 已经是详情页雏形，只需在其基础上补充浏览量/点赞/Edit 按钮逻辑；如果当前该路径是编辑页，需要做路径迁移（迁移时检查所有内部链接引用是否同步更新）。

2. **AdminContext 的 Provider 应包裹在根布局 `app/layout.tsx` 中**，确保全局可访问管理员状态。

3. **所有新增的图标统一使用 `lucide-react`**，尺寸与现有图标保持一致（如导航栏汉堡菜单的图标尺寸）。

4. **环境变量配置**：在 `.env.local` 中添加：
   ```
   NEXT_PUBLIC_ADMIN_PASSWORD=your_password_here
   ```
   并在 `.env.example` 中提供占位示例。

5. **代码注释**：所有"演示性实现"（如点赞数本地持久化、浏览量统计）需用注释清晰标注，方便后续接入真实后端时定位。

6. **响应式**：底部互动区域、Admin Modal、可见性单选标签均需适配移动端，遵循现有的响应式断点规范（< 768px 单列）。

---

## 十、开发顺序

请按以下顺序进行，每步完成后告知我，便于我逐步核对视觉一致性：

**Step 1**：搭建 AdminContext + AdminLoginModal + Footer 入口图标
- 验证密码登录/登出逻辑是否正常工作（可先用 console.log 或简单文字提示确认状态）

**Step 2**：作品集路由拆分
- 将编辑页迁移至 `/archive/[slug]/edit`
- 新建 `/archive/[slug]` 详情页（沿用第一版画廊布局）
- 创建 `NoPermissionPage` 组件并应用到 `/archive/new` 和 `/archive/[slug]/edit`

**Step 3**：Edit 按钮权限控制
- 详情页底部根据 `isAdmin` 状态渲染/隐藏 Edit 按钮
- Archive 列表页"+ 新建系列"按钮同理

**Step 4**：点赞 + 浏览量
- 实现 `LikeButton` 与 `ViewCounter` 组件
- 整合进详情页底部互动区域

**Step 5**：Notebook 可见性
- 类型定义新增 `visibility` 字段
- 新建/编辑表单新增 Public/Private 单选
- 列表页与详情页的可见性过滤逻辑
- `VisibilityBadge` 组件（管理员视角下的 Private 标识）

**Step 6**：Personal Projects 权限收尾
- Notebook 页面"+ 新建项目"按钮权限控制
- 详情页编辑/删除入口权限控制

---

**开始前请先简要说明：你将如何拆分 `/archive/[slug]` 的现有代码为详情页与编辑页，确保不丢失任何现有功能。确认方案无误后，从 Step 1 开始。**
