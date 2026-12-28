---
layout: doc
---

# 编辑指南

写给自己（以及以后可能来帮忙的人）的备忘：在这个站里写小说、博客时，怎么用 CSS 和 Vue 组件。本站「支持了什么」的清单在 [本站支持的特性](./feats.html)，这里只讲**怎么用**。

## 先记住四件事

0. 请不要轻易使用繁体中文写作，除非你的母语语文即繁体中文。
1. **文章天生就是 Vue 组件。** 每篇 `.md` 里可以直接写 frontmatter、Markdown、原生 HTML、`<style scoped>` 和 `<script setup>`，还能直接用全局注册好的 `<Donate />`、`<PdfViewer />` 等组件。
2. **每篇文章自己的排版留在文章里。** 特殊字体、局部上色、人物卡、credits 都写在这篇 `.md` 里，跟着文章走；只有全站通用的东西才放进 `.vitepress/`。
3. **小说只写横排原稿。** 竖排副本在 `npm run docs:dev` / `docs:build` 时从横排自动生成到 `novel-docs/vertical/`，不要手写、不要手改；不想要竖排的页面在 frontmatter 里写 `vertical: false`。
4. 改完先 `npm run docs:dev` 本地看，提交前跑 `npm run docs:build` 和 `npm run vertical:check`。

## 一篇文章长什么样

```markdown
---
layout: doc
---

# 标题

正文……

## Credits

<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  {
    avatar: 'https://avatars.githubusercontent.com/u/32533580',
    name: 'Zn',
    title: 'Author',
    links: [
      { icon: 'github', link: 'https://github.com/wujx3433' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/7619378' },
    ],
  },
]
</script>

<VPTeamMembers size="small" :members />

## 

<Donate />

<style scoped>
/* 这篇文章专属的样式写在这里 */
</style>
```

真实例子：[《真雀与小好》](./novel-docs/真雀与小好.html#credits)（正文、Credits、打赏、`<style scoped>` 都齐了）。

frontmatter 里可用的字段：

| 字段 | 作用 | 例子 |
| --- | --- | --- |
| `layout: doc` | 普通文档页（所有小说都显式写上） | [《合身》](./novel-docs/合身.html) |
| `vertical: false` | 不生成竖排副本 | [《散文·困》](./novel-docs/散文《困》.html)（只有横排，没有竖排页） |
| `pageClass: xxx` | 给页面根节点（`.Layout`）加一个 class，配合单独的 CSS 文件做整页样式 | [小说集首页](./novel-docs/index.html)（`pageClass: novel-index`） |

::: tip
`layout: Vertical` 是脚本自动写进竖排副本的，**原稿永远写 `layout: doc`**。`doc` / `page` / `home` 之外的 `layout` 值会被 VitePress 当成组件名渲染，不要自己乱写。
:::

## 行内 CSS：局部上色、换字体、居中

最省事的排版就是直接在文字外面包一层带 `style` 的标签，不用动任何全局文件。

### 给个别字/词上色

《予我》里区分两个「我」的写法：

```html
<span style="color: #8a69c3;">予</span> 与 <span style="color: #d796a0;">我</span>
```

当场效果：<span style="color: #8a69c3;">予</span> 与 <span style="color: #d796a0;">我</span>。

### 整段换字体或居中

《绝妙的互换术》里的大字：

```html
<div style="text-align: center;font-family: WDXL Lubrifont SC; font-size: 200%;">
她从未被赋予名字，只被分配过性别。
</div>
```

当场效果：

<div style="text-align: center;font-family: WDXL Lubrifont SC; font-size: 200%; line-height: 1.5;">
她从未被赋予名字，只被分配过性别。
</div>

其它在用的写法（下面每一行都是当场渲染出来的）：

<div style="text-align: right;">右对齐：给某个人的一句话。</div>
<div style="text-align: center;font-family: Cinzel; font-size: 200%;font-weight: 600; line-height: 1.4;">CINZEL</div>
<div style="text-align: center;font-family: Long Cang; font-size: 200%; line-height: 1.5;">手写体的落款</div>
<div style="font-family: LXGW Marker Gothic; font-size: 150%; line-height: 1.6;">马克笔感的正文，像写在白板上。</div>
<div style="text-align:center; font-style:italic;">斜体居中的献词——本文献给所有曾被误解、仍选择温柔以待的人。</div>

```html
<div style="text-align: right;">（右对齐）</div>
<div style="text-align: center;font-family: Cinzel; font-size: 200%;font-weight: 600;">（西文衬线题头）</div>
<div style="text-align: center;font-family: Long Cang; font-size: 200%;">（手写体）</div>
<div style="font-family: LXGW Marker Gothic; font-size: 150%;">（马克笔感正文）</div>
<div style="text-align:center; font-style:italic;">（斜体居中献词）</div>
```

::: tip
把 `font-size` 放大时记得顺手写 `line-height`（如 `line-height: 1.5`）。VitePress 正文的行高是按 `24px` 定死的，放大的字如果没带行高，多行时上下会叠在一起。
:::

### 可以直接写的字体

这些字体已经在 `.vitepress/theme/fonts.css` 里引入，`font-family` 直接写名字即可：

| 字体名 | 感觉 | 用过的文章 | 当场看看 |
| --- | --- | --- | --- |
| `Noto Serif SC` | 宋体/衬线，竖排默认字体 | 竖排版 | <span style="font-family: Noto Serif SC;">我能吞下玻璃而不伤身体。</span> |
| `Source Han Serif CN` | 思源宋体（可变字重） | 备用回退字体 | <span style="font-family: Source Han Serif CN;">我能吞下玻璃而不伤身体。</span> |
| `LXGW Marker Gothic` | 霞鹜漫黑，马克笔手写感 | [《褶皱里的光》](./novel-docs/褶皱里的光.html) | <span style="font-family: LXGW Marker Gothic;">我能吞下玻璃而不伤身体。</span> |
| `Long Cang` | 龙藏，连笔手写体 | [《褶皱里的光》](./novel-docs/褶皱里的光.html)、[《某一本日记》](./novel-docs/某一本日记.html) | <span style="font-family: Long Cang;">我能吞下玻璃而不伤身体。</span> |
| `WDXL Lubrifont SC` | 方正感标题字 | [《绝妙的互换术》](./novel-docs/绝妙的互换术.html) | <span style="font-family: WDXL Lubrifont SC;">我能吞下玻璃而不伤身体。</span> |
| `Cinzel` | 拉丁字母大写衬线 | [《某一本日记》](./novel-docs/某一本日记.html) | <span style="font-family: Cinzel; font-weight: 600;">The quick brown fox jumps over the lazy dog.</span> |
| `ZCOOL QingKe HuangYou` | 站酷庆科黄油体 | `.feature-flag` 标签 | <span style="font-family: ZCOOL QingKe HuangYou; font-size: 1.2em;">我能吞下玻璃而不伤身体。</span> |

想加新字体：把 `@import` 或 `@font-face` 加进 `.vitepress/theme/fonts.css`，然后照常写 `font-family`。

> 请不要轻易使用繁体中文写作，除非你的母语语文即繁体中文。

::: tip
Markdown 里，块级 HTML 标签**内部**的 `**加粗**`、空行分段等 Markdown 语法不会再被解析，请改用 `<strong>…</strong>`、`<p>…</p>`、`<br>` 等 HTML 标签（或者把 Markdown 写在标签外面）。
:::

## 页面内样式：`<style scoped>`

当排版变得复杂（一整组卡片、多种状态、暗色适配、响应式），就把样式写成一整块放在文章末尾，并加上 `scoped`。

- 写法：自己的 HTML 写 `<div class="char-gallery">…`，样式写 `.char-gallery { … }`。
- `<style scoped>` 只作用于**这一页**渲染出来的元素（Vue 会给它们加一个 `data-v-xxxx` 属性）。class 名字和别的文章或全站撞了也不会互相影响。
- 伪元素（`::before`、`::after`）、媒体查询（`@media`）、CSS 变量、`@keyframes` 都能用。

当场示例（下面这张卡片就是本页末尾那段 `<style scoped>` 渲染出来的；切到暗色模式，它的底色和描边会跟着变）：

<div class="guide-demo-card">
  <span class="guide-demo-badge">当场示例</span>
  <strong>只属于这一页的卡片</strong>
  <p>粉竖条（<code>::before</code>）、圆角、底色和暗色适配，全都写在本页末尾的 <code>&lt;style scoped&gt;</code> 里；别的页面既看不到它，也不会被它影响。</p>
</div>

完整实例看 [《真雀与小好》](./novel-docs/真雀与小好.html) 文末的 `<style scoped>`（人物卡），下面只列几个容易忘的要点。

### 暗色模式

VitePress 暗色时给 `<html>` 加 `.dark`。在 scoped 样式里直接写：

```css
html.dark .char-card { background: …; border-color: …; }
```

`html.dark` 本身不会被加上作用域属性，后面的 `.char-card` 是本页元素就行，规则能命中。

当场示例：上面那张 `.guide-demo-card` 卡片的暗色样式就是 `html.dark .guide-demo-card { … }`，点右上角的明暗开关切换一下就能看到。

### 穿透到子组件内部

`scoped` 默认只够到自己模板里写的元素。想改本页里**子组件内部**的元素（比如 `<Donate />` 的提示文字 `.donate-tip`、`<VPTeamMembers />` 内部），用 `:deep()`：

```css
/* 只改本页里打赏组件内部的提示文字样式 */
:deep(.donate-tip) { letter-spacing: 0.12em; }
```

当场示例：本页下面「`<Donate />` 爱发电打赏」里那行提示文字，字距就比别的页面宽一点——这是本页末尾 `<style scoped>` 里这条 `:deep()` 的效果；其它页面的打赏模块不受影响。

### 竖排页里的覆盖

竖排页用的是同一份正文 + 同一份 scoped 样式，只是外层套了 `.vertical-layout-container`。默认情况竖排会接管文字方向、字体、字号；某个块不适合竖排（比如人物卡想保持横排），就在自己的 scoped 样式里针对竖排覆写：

```css
/* 竖排页里让卡片保持横排 */
.vertical-layout-container .char-gallery {
  writing-mode: horizontal-tb;
  text-orientation: mixed;
  direction: ltr;
  letter-spacing: normal;
  text-align: left;
  grid-template-columns: 1fr;
  width: fit-content;
  break-inside: avoid;
  margin: 0;
}

/* 竖排页里单独调字号 */
.vertical-layout-container .char-name { font-size: 26px; }
```

反过来，普通页面里没写 `.vertical-layout-container` 前缀的规则只作用于横排。

示例见站内：[《真雀与小好》竖排页](./novel-docs/vertical/真雀与小好.html)——人物卡在竖排页里仍然按横排排布，就是靠 `.vertical-layout-container .char-gallery` 等几条覆写保住的；可以对照 [横排页](./novel-docs/真雀与小好.html)。

### 页面级 CSS 文件（`pageClass`）

如果样式非常多、或者页面结构完全自定义（比如 [小说首页](./novel-docs/index.html)），可以不用内联：

1. frontmatter 写 `pageClass: novel-index`（值就是页面根的 class 名）。
2. 新建 `.vitepress/theme/novel-index.css`，**每条选择器都以 `.novel-index` 开头**，暗色写 `html.dark .novel-index …`，避免漏到全站。
3. 在 `.vitepress/theme/index.ts` 里 `import './novel-index.css'`。

示例见站内：[小说集首页](./novel-docs/index.html) 的纸张底色、文字、作品卡片和暗色配色，全都来自 `.vitepress/theme/novel-index.css`（每条选择器带 `.novel-index` 前缀）。

## 全站通用的 class（不用自己定义）

定义在 `.vitepress/theme/custom.css`，任何文章里都能直接用：

| class | 样子 | 用法 |
| --- | --- | --- |
| `.dead` | 文字外加一圈细方框（示亡符） | `<span class="dead">白居易</span>` |
| `.green-btn` | 绿色按钮（#42b983），用于跳站外链接 | `<a class="green-btn" href="https://…" target="_blank">点我</a>` |
| `.purple-btn` | 紫色按钮（#9b59b6），用于站内跳转 / 打开正文 | `<a class="purple-btn" href="./feats.html">本站被支持的特性</a>` |
| `.feature-flag` | 紫底黄字、庆科黄油体的大标签，小说标题前的状态/特性标签 | `<a class="feature-flag" href="./…">已完结</a>` |

当场示例：

> 《长恨歌》作者：<span class="dead">白居易</span>

<a class="green-btn" href="https://vitepress.dev/zh/" target="_blank" rel="noopener">绿色按钮（跳站外）</a>
<a class="purple-btn" href="./feats.html">紫色按钮（看特性页）</a>
<a class="feature-flag" href="./novel-docs/真雀与小好.html">已完结</a>

按钮效果可以直接看 [本站支持的特性](./feats.html)；小说首页的新版卡片另有 `.work-status--done`、`.work-status--review`、`.btn-primary`、`.btn-ghost` 等，写在 `.vitepress/theme/novel-index.css` 里，只对带 `novel-index` 的页面生效。

## VitePress / Markdown 自带排版

### 标题与分隔线

- 标题：`#`、`##`、`###`……右侧目录（outline）收录 H2–H6。
- 分隔线：单独一行 `---`。横排下 `.vitepress/theme/hr.css` 会把它渲染成两端淡出、中间带菱形的装饰线；竖排有自己的分隔线样式。

当场示例：下面这条就是单独一行 `---` 渲染出来的分隔线。

---

### 提示 / 折叠容器

```markdown
::: danger
敏感内容提示之类。
:::

::: tip
小提示。
:::

::: details 点击展开：标题
默认收起的内容。再写一个 `:::` 结束。
:::
```

- 可用类型：`info`、`tip`、`warning`、`danger`、`details`。
- `details` **默认就是收起的**；VitePress 不支持在标题后加 `{open}` 来默认展开（写了会当成标题文字显示）。必须默认展开时，直接写原生 HTML：`<details open class="custom-block details"><summary>标题</summary>…</details>`。
- 现成例子：小说开头的 `::: danger` 预警（《我见新天新地》等）、研究报告里的 `::: details LaTeX源代码`、首页版权声明的 `::: details 点击展开：第三方素材版权声明`。

当场示例（五种容器都渲染在这里，点开折叠容器试试）：

::: info
`info`：普通说明。
:::

::: tip
`tip`：小提示。
:::

::: warning
`warning`：需要注意的地方。
:::

::: danger
`danger`：小说开头的敏感内容预警用的就是它。
:::

::: details 点击展开：这是一个折叠容器
`details`：默认收起，点开才看得到这段内容。
:::

### 数学公式

`.vitepress/config.mts` 里配了 `markdown-it-mathjax3`：

```markdown
行内 $E = mc^2$，块级：

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$
```

当场渲染：

行内公式：欧拉公式 $e^{i\pi} + 1 = 0$ 写在句子中间。

块级公式：

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

已知限制：`\oiint`（闭合曲面二重积分号）不支持，可用 `\unicode{x222F}` 一类写法替代；`doc` 布局下 `\begin{cases}` 过宽时会出现横向滚动条。竖排里公式会自动旋转 90° 以贴合竖排。

### 图片

- 放 `public/` 下的图片：`![说明](/文件名.png)`，或 `<img src="/文件名.png" style="…">`。
- 也可以直接引用外链图片。
- 需要居中/控制宽度：

```html
<p align="center"><img src="/文件名.png" alt="…" style="max-width: 100%;"></p>
```

当场示例（图片用的是 `public/Zn头像.png`）：

<p align="center">
  <img src="/Zn头像.png" alt="Zn 的头像（图片示例）" width="120" style="border-radius: 12px;">
</p>

站内现成用法：[根首页](./index.html) 的头像（`/Zn头像.png`）与爱发电二维码（`/afdian-ZnP.png`），以及各篇博客里的截图——图片文件都放在 `public/` 下。

## Vue 组件与插件

Markdown 页会被编译成 Vue 组件，所以可以：

- 直接写全局注册好的组件标签（`<Donate />`、`<PdfViewer />`）；
- 在文章末尾写 `<script setup>` 导入组件、定义数据，用 `:` 传参（`<VPTeamMembers size="small" :members />`）；
- 使用 `{{ 变量 }}`、`v-if`、`v-for`、`@click` 等 Vue 语法（正文里少用，别把文章写成模板）。

惯例是**一篇文章只在末尾放一个 `<script setup>`**，需要用到什么就都在里面 import / 定义。

### Credits：作者署名卡片（每篇小说末尾）

```markdown
## Credits

<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  {
    avatar: 'https://avatars.githubusercontent.com/u/32533580',
    name: 'Zn',
    title: 'Author',
    links: [
      { icon: 'github', link: 'https://github.com/wujx3433' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/7619378' },
    ],
  },
  {
    avatar: 'https://avatars.githubusercontent.com/u/19746684',
    name: 'Gekka Saori',
    title: 'Proofreader',
    links: [
      { icon: 'github', link: 'https://github.com/GekkaSaori' },
    ],
  },
]
</script>

<VPTeamMembers size="small" :members />
```

- `VPTeamMembers` 是 VitePress 默认主题自带的组件，从 `vitepress/theme` 导入。
- `members` 每一项：`avatar`（头像 URL）、`name`、`title`（Author / Proofreader / …）、`links`（数组，`icon` 可用主题内置图标如 `github`、`bilibili`、`twitter`…，`link` 为地址）。多人就继续往数组里加。
- 之后惯例接 `## `（空二级标题，占目录位）和 `<Donate />`；也有文章会再放一条 `---` 和献词。

站内现成例子：[《真雀与小好》的 Credits](./novel-docs/真雀与小好.html#credits)、[《予我》的 Credits](./novel-docs/予我.html#credits)。

### `<Donate />` 爱发电打赏

已全局注册，直接写标签即可：

```html
<Donate />
```

当场效果（缺省参数，打赏链接指向站长自己；上面 `:deep()` 那条示例让这里的提示文字字距稍宽）：

<Donate />

默认指向站长的爱发电主页，按钮文字是 `Buy me a coffee`。可传参数：

```html
<Donate afdianUrl="https://afdian.com/a/你的用户名" btnText="请我喝一杯" />
```

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `afdianUrl` | `https://afdian.com/a/wujx3433` | 爱发电主页地址 |
| `btnText` | `Buy me a coffee` | 按钮文字 |

（组件里还声明了 `afdianNickname`，默认 `Zn`，目前模板没用上。）组件位于 `.vitepress/components/Donate.vue`，样式自带 scoped，暗色背景在 `custom.css` 里有全局覆盖。

### `<PdfViewer />` PDF 阅读器

把 PDF 放进 `public/`，然后：

```markdown
<PdfViewer url="/文件名.pdf" />
```

- `url` 必填，按站点根目录写（如 `/散文《困》.pdf`）。
- 组件会从 `/pdfjs/pdf.worker.mjs` 加载 worker，PDF 文件换名字时记得把 `url` 一起改。
- `scale` 参数目前实际固定为 1.0；`pdfjsVersion` 声明了但没参与渲染。日常只用 `url`。
- PDF 页通常加 `vertical: false`，并像 [《散文·困》](./novel-docs/散文《困》.html) 那样放一组兜底按钮：

示例见站内：[《散文·困》](./novel-docs/散文《困》.html)（PDF、兜底按钮、Credits 全套）和 [《关于控制高校跨性别毒素外扩的研究报告（修订版）》](./novel-docs/关于控制高校跨性别毒素外扩的研究报告（修订版）.html)。

```html
<PdfViewer url="/散文《困》.pdf" />

## 无法加载？

<a href="/散文《困》.pdf" target="_blank" class="green-btn">
  点我在新窗口阅读
</a>

<a href="/散文《困》.pdf" download class="green-btn">
  点我下载PDF
</a>
```

### 回到顶部按钮

`BackToTop.vue` 已经挂在布局的 `layout-bottom` 上，每页滚动超过 300px 自动出现，文章里不用写。

当场示例：把本页往下滚一点，右下角出现的那个「回到顶部」按钮就是它（别的页面也都有）。

### 想新加一个 Vue 组件

1. 在 `.vitepress/components/` 新建 `MyBlock.vue`（普通 Vue 单文件组件，`<template>` + `<style scoped>`）。
2. 在 `.vitepress/theme/index.ts` 里 import 并全局注册：

```ts
import MyBlock from '../components/MyBlock.vue'

export default {
  extends: DefaultTheme,
  // …Layout、enhanceApp 其它内容…
  enhanceApp({ app }) {
    // …原有注册…
    app.component('MyBlock', MyBlock)
  },
} satisfies Theme
```

3. 之后任意文章里直接写 `<MyBlock>…</MyBlock>`。若只想在某一篇里用，就在那篇的 `<script setup>` 里 `import MyBlock from '/…/MyBlock.vue'`（或相对路径）局部使用，不用全局注册。

`.vitepress/theme/index.ts` 里目前负责：引入 fonts / style / custom / hr / novel-index 样式；注册 `PdfViewer`、`Donate`、`Vertical`；给布局挂 `BackToTop`。

### 想新加一个插件

- **markdown-it 插件**：加在 `.vitepress/config.mts` 的 `markdown.config` 里，参照现有 `mathjax3` 的 `md.use(插件, 选项)` 写法。
- **Vue 插件**：在 `.vitepress/theme/index.ts` 的 `enhanceApp({ app })` 里 `app.use(MyPlugin)`。

### 修改主题样式

- 全站通用的样式放 `.vitepress/theme/`（`custom.css`、`hr.css`、`novel-index.css` 等），在 `theme/index.ts` 里 import。它们的效果都能在本页看到：`custom.css` 的示亡符/按钮/特性标签看上面「全站通用的 class」的当场示例，`hr.css` 的分隔线看「标题与分隔线」的当场示例，`novel-index.css` 看 [小说集首页](./novel-docs/index.html)。
- 只属于某一页的样式留在那一页（`<style scoped>` 或 `pageClass` + 独立 CSS）。
- 主题配置（标题、导航、社交链接、搜索、footer、`outline: [2, 6]`）都在 `.vitepress/config.mts` 的 `themeConfig`。

## 竖排：自动生成，不用手写

- 原稿（`novel-docs/*.md`）永远是唯一来源，写横排。
- 每次 `npm run docs:dev` 启动、每次 `npm run docs:build`，`.vitepress/scripts/sync-vertical.mjs` 会把 `novel-docs/` 下的原稿派生到 `novel-docs/vertical/<同名>.md`：frontmatter 换成 `layout: Vertical` 并加上「自动生成，请勿手改」的头部注释。
- dev 运行时脚本也在监听 `novel-docs/*.md` 的新增、修改、删除并自动重新同步。
- `novel-docs/vertical/` 整个目录在 `.gitignore` 里，是构建产物，**不要手改、不要提交**。要删要改都回到横排原稿。
- 不想生成竖排：frontmatter 写 `vertical: false`（[《散文·困》](./novel-docs/散文《困》.html) 就是例子）。注意它只是跳过竖排生成，横排页照样会被构建发布。
- `novel-docs/index.md` 是小说集首页，不参与派生。

竖排页的地址：`/novel-docs/vertical/<文件名>.html`，横排是 `/novel-docs/<文件名>.html`。

示例见站内：[《予我》竖排页](./novel-docs/vertical/予我.html)（对照 [横排页](./novel-docs/予我.html)）；[《真雀与小好》竖排页](./novel-docs/vertical/真雀与小好.html)（对照 [横排页](./novel-docs/真雀与小好.html)，人物卡在竖排里保持横排）。

命令一览：

| 命令 | 作用 |
| --- | --- |
| `npm run docs:dev` | 本地开发预览（自动先同步竖排，并监听改动） |
| `npm run docs:build` | 生产构建（自动先同步竖排） |
| `npm run docs:preview` | 预览构建产物（http://localhost:4173） |
| `npm run vertical:sync` | 只手动同步一次竖排副本 |
| `npm run vertical:check` | 只校验竖排副本是否与原稿一致（不一致退出码 1，适合提交前检查） |

竖排组件 `.vitepress/components/Vertical.vue` 负责：正文竖向排版（`writing-mode: vertical-rl`）、字体与字号、引号自动换成竖排惯用的『』「」、公式旋转、公式过宽时的滚动、上一节/下一节导航、**亮/暗配色**（原来在 `custom.css` 的那几条 `html.dark .vertical-layout-container` 规则现在也在这个组件里）。所以竖排里看到怪样式，先看这个文件；要针对某一篇的某个块微调，就在那篇的 scoped 样式里写 `.vertical-layout-container .你的类 { … }`。

## 新增 / 修改一部小说的流程

1. 在 `novel-docs/` 新建 `<标题>.md`，frontmatter 写 `layout: doc`。
2. 正文照常写 Markdown；特殊排版、局部 CSS、`<style scoped>`、`<script setup>`、`<Donate />` 都直接内联在这篇里。
3. 打开 `novel-docs/index.md`（小说集首页），在 `.works-grid` 里加一张作品卡片，比如：

```html
<article class="work">
  <div class="work-head">
    <span class="work-status work-status--done">已完结</span>
    <span class="work-index">03</span>
  </div>
  <h3 class="work-title"><a href="./合身.html" target="_blank" rel="noopener">合身</a></h3>
  <p class="work-desc">一句话简介。</p>
  <div class="work-actions">
    <a class="btn btn-primary" href="./合身.html" target="_blank" rel="noopener">阅读全文</a>
    <a class="btn btn-ghost" href="./vertical/合身.html" target="_blank" rel="noopener">竖排阅读</a>
  </div>
</article>
```

- 多段简介用 `<div class="work-desc"><p>…</p><p>…</p></div>`。
- 状态胶囊：`work-status--done`（已完结）、`work-status--review`（同行评审中）；其它文案可以沿用某个 class 或自己在 `novel-index.css` 加变体。每张卡右上角的序号 `work-index` 是手写的，加了新卡片记得顺手调整。
- 外部链接（期刊页 / GitHub 仓库）用 `btn-primary` + `btn-ghost`；不生成竖排的卡片只放「阅读全文」一个按钮。
- 加了竖排页面后，记得把竖排链接指向 `./vertical/<标题>.html`。
4. `npm run docs:dev` 看横排和竖排效果；提交前 `npm run docs:build`（会重新生成竖排）和 `npm run vertical:check`。

真实例子：[小说集首页](./novel-docs/index.html) 里的作品卡片都是这个结构（首推卡多一个 `work--featured`）。

## 目录速查：东西该放哪

| 东西 | 位置 |
| --- | --- |
| 小说横排原稿 | `novel-docs/<标题>.md` |
| 竖排副本（自动生成，勿手改、勿提交） | `novel-docs/vertical/<标题>.md` |
| 小说集首页 | `novel-docs/index.md` |
| 每篇专属样式 | 该篇文末的 `<style scoped>` |
| 首页专属样式 | `.vitepress/theme/novel-index.css` |
| 全站通用样式（按钮、示亡符、打赏暗色等） | `.vitepress/theme/custom.css` |
| 字体引入 | `.vitepress/theme/fonts.css` |
| 分隔线样式 | `.vitepress/theme/hr.css` |
| 组件 | `.vitepress/components/*.vue` |
| 组件注册 / 主题入口 | `.vitepress/theme/index.ts` |
| 站点配置、markdown 插件 | `.vitepress/config.mts` |
| 竖排生成脚本 | `.vitepress/scripts/sync-vertical.mjs` |
| 静态资源（PDF、图片等） | `public/` |
| 本站特性清单（用户视角） | [feats.md](./feats.html) |
| 这篇编辑指南 | [guide.md](./guide.html) |

<style scoped>
/* ===== 编辑指南自己的当场示例（只在本页生效） ===== */
.guide-demo-card {
  position: relative;
  margin: 14px 0 20px;
  padding: 16px 18px 14px 22px;
  border: 1px solid #f0d9e2;
  border-radius: 12px;
  background: linear-gradient(135deg, #fff9f6 0%, #fdf4f7 100%);
}
.guide-demo-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(180deg, #ec78a6, #f3aec4);
}
.vp-doc .guide-demo-card p {
  margin: 8px 0 0;
  color: #6b5f59;
  font-size: 14.5px;
  line-height: 1.8;
}
.guide-demo-card strong {
  color: #3a3330;
  font-weight: 600;
}
.guide-demo-badge {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 9px 2px;
  border-radius: 999px;
  background: #fbe9ef;
  color: #bf5a78;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
html.dark .guide-demo-card {
  border-color: #5a3c46;
  background: linear-gradient(135deg, #2b2226 0%, #2e2429 100%);
}
html.dark .guide-demo-badge {
  background: #4a2f3a;
  color: #f0a3bd;
}
html.dark .vp-doc .guide-demo-card p {
  color: #c9beb5;
}
html.dark .guide-demo-card strong {
  color: #ece3db;
}
/* 下面这条 :deep() 只改本页 Donate 组件内部的提示文字，别的页面不受影响 */
:deep(.donate-tip) {
  letter-spacing: 0.12em;
}
</style>
