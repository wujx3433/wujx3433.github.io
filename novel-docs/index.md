---
layout: doc
---
<style scoped>
/* ==========================================================
   小说集首页 · 暖纸书单
   基调取自博客首页：米白卡片、细暖描边、柔粉点缀
   ========================================================== */

.novel-intro,
.notice-board,
.novel-tags,
.works-note,
.works-grid,
.novel-paper,
.novel-lead,
.novel-contacts,
.faq-list {
  --n-paper: #fffbf5;
  --n-paper-soft: #fff8f0;
  --n-ink: #3a3330;
  --n-ink-2: #6b5f59;
  --n-ink-3: #a2938a;
  --n-line: #f0e8de;
  --n-line-2: #eadfd3;
  --n-pink: #ec78a6;
  --n-pink-ink: #bf5a78;
  --n-pink-deep: #a94e6c;
  --n-pink-soft: #fbe9ef;
  --n-pink-wash: #fdf3f6;
  --n-amber: #b48a52;
  --n-amber-bar: #dec9a6;
  --n-amber-ink: #96683a;
  --n-amber-soft: #fdf4e6;
  --n-amber-line: #f4e4ca;
  --n-rose-ink: #9c5664;
  --n-rose-soft: #fdf3f6;
  --n-rose-line: #f6dbe2;
  --n-lilac: #7a55a3;
  --n-lilac-soft: #f8f2fb;
  --n-lilac-line: #efe4f6;
  --n-blue: #4a77a8;
  --n-blue-soft: #e8f1f9;
  --n-shadow: 0 2px 12px rgba(120, 80, 60, 0.06);
  --n-shadow-hover: 0 12px 26px -18px rgba(190, 100, 130, 0.45);
  --n-ease: 0.25s ease;
}

html.dark .novel-intro,
html.dark .notice-board,
html.dark .novel-tags,
html.dark .works-note,
html.dark .works-grid,
html.dark .novel-paper,
html.dark .novel-lead,
html.dark .novel-contacts,
html.dark .faq-list {
  --n-paper: #2a2520;
  --n-paper-soft: #2f2924;
  --n-ink: #ece3db;
  --n-ink-2: #b7aaa1;
  --n-ink-3: #9a8d84;
  --n-line: #3a3530;
  --n-line-2: #463f39;
  --n-pink: #e58ba9;
  --n-pink-ink: #f0a3bd;
  --n-pink-deep: #f7b9ce;
  --n-pink-soft: #3b2830;
  --n-pink-wash: #32262b;
  --n-amber: #d3ad74;
  --n-amber-bar: #7d6a4c;
  --n-amber-ink: #d8b37d;
  --n-amber-soft: #3a3128;
  --n-amber-line: #4b3f32;
  --n-rose-ink: #e0a2ad;
  --n-rose-soft: #33262b;
  --n-rose-line: #4a333a;
  --n-lilac: #c9a6e6;
  --n-lilac-soft: #332b3d;
  --n-lilac-line: #463a52;
  --n-blue: #8fb8e2;
  --n-blue-soft: #22303f;
  --n-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
  --n-shadow-hover: 0 12px 26px -18px rgba(0, 0, 0, 0.6);
}

/* ---------- 标题层级 ---------- */
.vp-doc h1 {
  margin: 0 0 8px;
  padding: 0;
  border: none;
  font-family: "Noto Serif SC", "Songti SC", "STSong", serif;
  font-size: 38px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.06em;
  color: #3a3330;
}
html.dark .vp-doc h1 {
  color: #ece3db;
}
.vp-doc h1::after {
  content: "";
  display: block;
  width: 52px;
  height: 3px;
  margin-top: 16px;
  border-radius: 2px;
  background: linear-gradient(90deg, #ec78a6, #f6c3d4);
}
html.dark .vp-doc h1::after {
  background: linear-gradient(90deg, #e58ba9, #7a4a5c);
}

.vp-doc h2 {
  position: relative;
  margin: 46px 0 16px;
  padding: 0 0 0 16px;
  border-top: none;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.02em;
  color: #3a3330;
}
.vp-doc h1 + h2 {
  margin-top: 26px;
}
.vp-doc h2::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 4px;
  height: 18px;
  margin-top: -9px;
  border-radius: 2px;
  background: linear-gradient(180deg, #ec78a6, #f3aec4);
}
html.dark .vp-doc h2 {
  color: #ece3db;
}
html.dark .vp-doc h2::before {
  background: linear-gradient(180deg, #e58ba9, #a85f7a);
}

/* ---------- 仓库简介：首字下沉 ---------- */
.novel-intro {
  margin: 0;
  font-size: 16px;
  line-height: 2;
  color: var(--n-ink-2);
}
.novel-intro::first-letter {
  float: left;
  margin: 7px 12px 0 0;
  font-family: "Noto Serif SC", "Songti SC", "STSong", serif;
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
  color: var(--n-pink-ink);
}

/* ---------- 阅读须知：一页柔和的注意事项 ---------- */
.notice-board {
  margin: 2px 0 0;
  padding: 5px 24px 5px 22px;
  background: var(--n-paper-soft);
  border: 1px solid var(--n-line);
  border-radius: 14px;
  box-shadow: var(--n-shadow);
}
.notice {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 12px;
  align-items: start;
  padding: 13px 0 13px 14px;
}
.notice + .notice {
  border-top: 1px dashed var(--n-line-2);
}
.notice--soft {
  border-left: 2px solid var(--n-amber-bar);
}
.notice--strong {
  border-left: 2px solid var(--n-pink);
}
.notice-no {
  font-family: "Noto Serif SC", "Songti SC", serif;
  font-style: italic;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 2.3;
}
.notice--soft .notice-no {
  color: var(--n-amber);
}
.notice--strong .notice-no {
  color: var(--n-pink-ink);
}
.notice-text {
  margin: 0;
  font-size: 14.5px;
  line-height: 2;
  color: var(--n-ink-2);
}
.notice--strong .notice-text {
  color: var(--n-ink);
}
.notice-text strong {
  font-weight: 600;
  color: inherit;
}

/* ---------- 共同标签 ---------- */
.novel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 9px;
  margin: 2px 0 0;
}
.novel-tag {
  display: inline-block;
  padding: 3px 13px 4px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--n-ink-2);
  background: var(--n-paper);
  border: 1px solid var(--n-line);
  border-radius: 999px;
  transition: color var(--n-ease), border-color var(--n-ease), background var(--n-ease), transform var(--n-ease);
}
.novel-tag:hover {
  color: var(--n-pink-ink);
  border-color: var(--n-pink);
  background: var(--n-pink-wash);
  transform: translateY(-1px);
}

/* ---------- 作品目录：暖纸书单 ---------- */
.works-note {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--n-ink-3);
}
.works-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}
.work {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 20px 20px 17px;
  background: var(--n-paper);
  border: 1px solid var(--n-line);
  border-radius: 14px;
  box-shadow: var(--n-shadow);
  transition: transform var(--n-ease), border-color var(--n-ease), box-shadow var(--n-ease);
}
.work:hover {
  transform: translateY(-3px);
  border-color: var(--n-pink);
  box-shadow: var(--n-shadow-hover);
}
.work-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 0 0 10px;
}
.work-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px 3px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0.04em;
  border-radius: 999px;
}
.work-status::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}
.work-status--done {
  color: var(--n-pink-ink);
  background: var(--n-pink-soft);
}
.work-status--review {
  color: var(--n-blue);
  background: var(--n-blue-soft);
}
.work-index {
  font-family: "Noto Serif SC", "Songti SC", serif;
  font-style: italic;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--n-ink-3);
  opacity: 0.9;
}
html.dark .work-index {
  opacity: 0.95;
}
.vp-doc .work-title {
  margin: 0;
  padding: 0;
  border: none;
  font-family: "Noto Serif SC", "Songti SC", "STSong", serif;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.02em;
  color: var(--n-ink);
}
.vp-doc .work-title a {
  color: inherit;
  font-weight: inherit;
  text-decoration: none;
  transition: color var(--n-ease);
}
.vp-doc .work-title a:hover {
  color: var(--n-pink-ink);
}
.work-desc {
  margin: 9px 0 0;
  font-size: 14px;
  line-height: 1.85;
  color: var(--n-ink-2);
}
.work-desc p {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}
.work-desc p + p {
  margin-top: 5px;
}

/* 悬在作品里的提醒 */
.work-alert {
  position: relative;
  display: block;
  margin: 10px 0 0;
  padding: 7px 10px 7px 33px;
  font-size: 12.5px;
  line-height: 1.75;
  border-radius: 9px;
  border: 1px solid transparent;
}
.work-alert::before {
  content: "!";
  position: absolute;
  left: 10px;
  top: 10px;
  width: 15px;
  height: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  color: #fff;
  border-radius: 50%;
}
.work-alert strong {
  font-weight: 600;
  color: inherit;
}
.work-alert + .work-alert {
  margin-top: 6px;
}
.work-alert--amber {
  color: var(--n-amber-ink);
  background: var(--n-amber-soft);
  border-color: var(--n-amber-line);
}
.work-alert--amber::before {
  background: #d9a45f;
}
.work-alert--rose {
  color: var(--n-rose-ink);
  background: var(--n-rose-soft);
  border-color: var(--n-rose-line);
}
.work-alert--rose::before {
  background: #dd8d9f;
}
html.dark .work-alert--amber::before {
  background: #b08a56;
}
html.dark .work-alert--rose::before {
  background: #b87d8b;
}

/* 原创音乐联动 */
.work-music {
  display: block;
  margin: 10px 0 0;
  padding: 7px 11px;
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--n-lilac);
  background: var(--n-lilac-soft);
  border: 1px solid var(--n-lilac-line);
  border-radius: 9px;
}
.work-music-label {
  font-weight: 600;
  margin-right: 4px;
}
.vp-doc .work-music a {
  color: inherit;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(122, 85, 163, 0.35);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: color var(--n-ease);
}
.vp-doc .work-music a:hover {
  color: #5d3a86;
  text-decoration-color: currentColor;
}
html.dark .vp-doc .work-music a:hover {
  color: #e3c8fa;
}

/* 按钮 */
.work-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 15px;
}
.vp-doc .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 15px 7px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0.02em;
  border-radius: 9px;
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--n-ease), background var(--n-ease), border-color var(--n-ease), transform var(--n-ease), box-shadow var(--n-ease);
}
.vp-doc .btn-primary {
  color: #fff;
  background: var(--n-pink-ink);
  border: 1px solid transparent;
  box-shadow: 0 4px 12px -6px rgba(191, 90, 120, 0.55);
}
.vp-doc .btn-primary:hover {
  color: #fff;
  background: var(--n-pink-deep);
  transform: translateY(-1px);
}
.vp-doc .btn-ghost {
  color: var(--n-pink-ink);
  background: transparent;
  border: 1px solid rgba(191, 90, 120, 0.38);
}
.vp-doc .btn-ghost:hover {
  color: var(--n-pink-deep);
  background: var(--n-pink-wash);
  border-color: var(--n-pink);
}
html.dark .vp-doc .btn-primary {
  color: #2a1a20;
  background: #e58ba9;
  box-shadow: 0 4px 12px -6px rgba(0, 0, 0, 0.6);
}
html.dark .vp-doc .btn-primary:hover {
  color: #2a1a20;
  background: #f0a3bd;
}
html.dark .vp-doc .btn-ghost {
  border-color: rgba(240, 163, 189, 0.4);
}
html.dark .vp-doc .btn-ghost:hover {
  color: #f7c3d3;
  background: rgba(240, 163, 189, 0.14);
  border-color: var(--n-pink-ink);
}

/* 首推：新作占满一整行，像摊开的一页扉页 */
.work--featured {
  grid-column: 1 / -1;
  padding: 26px 28px 22px;
  background:
    radial-gradient(120% 150% at 100% 0%, rgba(236, 120, 166, 0.14) 0%, rgba(236, 120, 166, 0) 52%),
    var(--n-paper);
  border-color: #f3dfe4;
}
html.dark .work--featured {
  background:
    radial-gradient(120% 150% at 100% 0%, rgba(229, 139, 169, 0.16) 0%, rgba(229, 139, 169, 0) 52%),
    var(--n-paper);
  border-color: #4a3a3c;
}
.work--featured .work-title {
  font-size: 27px;
  letter-spacing: 0.05em;
}
.work--featured .work-desc {
  max-width: 34em;
  font-size: 15px;
}
.work--featured .work-actions {
  padding-top: 18px;
}
.work--featured .btn {
  padding: 8px 20px 9px;
  font-size: 13.5px;
}

/* ---------- 许可协议 ---------- */
.novel-paper {
  margin: 2px 0 0;
  padding: 18px 22px 16px;
  background: var(--n-paper);
  border: 1px solid var(--n-line);
  border-radius: 14px;
  box-shadow: var(--n-shadow);
  font-size: 14px;
  line-height: 1.9;
  color: var(--n-ink-2);
}
.novel-paper p {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}
.novel-paper p + p {
  margin-top: 8px;
}
.novel-paper .paper-copy {
  font-family: "Noto Serif SC", "Songti SC", serif;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--n-ink);
}
.novel-paper .paper-badge {
  margin-top: 12px;
}
.novel-paper .paper-badge img {
  display: inline-block;
  vertical-align: middle;
  border-radius: 2px;
}
.vp-doc .novel-paper a {
  color: var(--n-pink-ink);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(191, 90, 120, 0.4);
  text-underline-offset: 3px;
  transition: color var(--n-ease);
}
.vp-doc .novel-paper a:hover {
  color: var(--n-pink-deep);
  text-decoration-color: currentColor;
}

/* ---------- 反馈与交流 ---------- */
.novel-lead {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--n-ink-2);
}
.novel-contacts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
}
.vp-doc .contact-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--n-paper);
  border: 1px solid var(--n-line);
  border-radius: 12px;
  box-shadow: var(--n-shadow);
  text-decoration: none;
  transition: transform var(--n-ease), border-color var(--n-ease), box-shadow var(--n-ease);
}
.vp-doc .contact-card:hover {
  transform: translateX(4px);
  border-color: var(--n-pink);
  box-shadow: var(--n-shadow-hover);
}
.contact-ico {
  flex: none;
  font-size: 18px;
  line-height: 1;
}
.contact-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.contact-label {
  font-size: 12px;
  line-height: 1.6;
  letter-spacing: 0.02em;
  color: var(--n-ink-3);
}
.contact-value {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--n-pink-ink);
  word-break: break-all;
}

/* ---------- FAQ ---------- */
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 2px 0 0;
}
.faq-item {
  background: var(--n-paper);
  border: 1px solid var(--n-line);
  border-radius: 12px;
  box-shadow: var(--n-shadow);
  overflow: hidden;
  transition: border-color var(--n-ease), box-shadow var(--n-ease);
}
.faq-item[open] {
  border-color: #f3d3dd;
  box-shadow: 0 8px 20px -16px rgba(190, 100, 130, 0.4);
}
html.dark .faq-item[open] {
  border-color: #5a3c46;
  box-shadow: 0 8px 20px -16px rgba(0, 0, 0, 0.6);
}
.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  list-style: none;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--n-ink);
  transition: background var(--n-ease), color var(--n-ease);
}
.faq-item summary::-webkit-details-marker {
  display: none;
}
.faq-item summary::after {
  content: "+";
  flex: none;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 19px;
  font-weight: 400;
  line-height: 1;
  color: var(--n-pink-ink);
  transition: transform var(--n-ease);
}
.faq-item[open] summary::after {
  transform: rotate(45deg);
}
.faq-item summary:hover {
  background: var(--n-pink-wash);
  color: var(--n-pink-ink);
}
.faq-body {
  padding: 2px 18px 15px;
  font-size: 14px;
  line-height: 1.95;
  color: var(--n-ink-2);
}
.faq-body p {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}
.faq-body strong,
.faq-body b {
  font-weight: 600;
  color: var(--n-ink);
}
.vp-doc .faq-body a {
  color: var(--n-pink-ink);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(191, 90, 120, 0.4);
  text-underline-offset: 3px;
  transition: color var(--n-ease);
}
.vp-doc .faq-body a:hover {
  color: var(--n-pink-deep);
  text-decoration-color: currentColor;
}

/* ---------- 移动端 ---------- */
@media (max-width: 680px) {
  .vp-doc h1 {
    font-size: 30px;
  }
  .vp-doc h2 {
    margin-top: 40px;
    font-size: 20px;
  }
  .novel-intro {
    font-size: 15px;
  }
  .novel-intro::first-letter {
    float: none;
    margin: 0;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    color: inherit;
  }
  .notice-board {
    padding: 4px 16px 4px 14px;
  }
  .notice {
    column-gap: 8px;
    padding: 12px 0 12px 10px;
  }
  .notice-text {
    font-size: 14px;
  }
  .works-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .work {
    padding: 18px 16px 15px;
  }
  .work:hover {
    transform: none;
  }
  .work--featured {
    padding: 20px 18px 18px;
  }
  .work--featured .work-title {
    font-size: 24px;
  }
  .novel-contacts {
    grid-template-columns: 1fr;
  }
  .vp-doc .contact-card:hover {
    transform: none;
  }
  .novel-paper {
    padding: 16px 18px 14px;
  }
  .faq-item summary {
    padding: 12px 15px;
  }
  .faq-body {
    padding: 2px 15px 13px;
  }
}
</style>

# 来自Zn的小说集

## 仓库简介

<p class="novel-intro">本仓库收录了Zn创作的以跨性别、性别认同等为主题的原创小说，旨在记录成长、探索与治愈的故事。</p>

## 阅读须知

<div class="notice-board">
  <div class="notice notice--soft">
    <span class="notice-no">01</span>
    <p class="notice-text">部分内容涉及性别认同、心理成长等敏感话题，<strong>请理性阅读</strong>。如有不适，请及时退出。</p>
  </div>
  <div class="notice notice--soft">
    <span class="notice-no">02</span>
    <p class="notice-text">本仓库内的一切内容均<strong>不构成医疗建议</strong>，如有不适，请线下就医。</p>
  </div>
  <div class="notice notice--strong">
    <span class="notice-no">03</span>
    <p class="notice-text"><strong>请勿模仿文中的任何行为。</strong>小说内容仅为虚构创作，现实生活中请遵守法律法规及社会规范。因模仿或参考文中行为而造成的任何后果，<strong>作者概不负责</strong>。</p>
  </div>
  <div class="notice notice--strong">
    <span class="notice-no">04</span>
    <p class="notice-text">本仓库内容建议<strong>18岁及以上</strong>读者阅读。</p>
  </div>
  <div class="notice notice--soft">
    <span class="notice-no">05</span>
    <p class="notice-text">作品内容仅代表作者个人观点，与任何组织、机构或团体无关。</p>
  </div>
  <div class="notice notice--soft">
    <span class="notice-no">06</span>
    <p class="notice-text">请尊重作者及相关人物隐私，<strong>勿对文中角色或事件进行现实追查</strong>。</p>
  </div>
</div>

## 作品共同标签

<div class="novel-tags">
  <span class="novel-tag">跨性别</span>
  <span class="novel-tag">同性</span>
  <span class="novel-tag">双女主</span>
  <span class="novel-tag">服药</span>
  <span class="novel-tag">宗教</span>
  <span class="novel-tag">药娘</span>
  <span class="novel-tag">性别认同</span>
  <span class="novel-tag">LGBTQ+</span>
  <span class="novel-tag">自我探索</span>
  <span class="novel-tag">亲密关系描写</span>
  <span class="novel-tag">青春成长</span>
  <span class="novel-tag">情感描写</span>
  <span class="novel-tag">精神健康</span>
  <span class="novel-tag">家庭关系</span>
  <span class="novel-tag">校园</span>
  <span class="novel-tag">亲密关系</span>
  <span class="novel-tag">生命</span>
  <span class="novel-tag">医学</span>
</div>

## 作品目录

<p class="works-note">作品简介由AI总结而成，请注意分辨。</p>

<div class="works-grid">
  <article class="work work--featured">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">01</span>
    </div>
    <h3 class="work-title"><a href="./真雀与小好.html" target="_blank" rel="noopener">真雀与小好</a></h3>
    <p class="work-desc">有一天，这位把雀庄当咖啡馆的女孩走进了店铺的深处……</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./真雀与小好.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/真雀与小好.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--review">同行评审中</span>
      <span class="work-index">02</span>
    </div>
    <h3 class="work-title"><a href="https://shitspace.xyz/article/e0c0c949-0a6d-40cf-823e-2c0ac16b22e6" target="_blank" rel="noopener">铁框里的自己：家庭高压下跨性别女性的自我认同困境</a></h3>
    <p class="work-desc">本文以学术论文为文体框架，书写跨性别女性视角的形式小说，结合亲身经历剖析东亚家庭高压下跨性别女性的自我认同困境。拆解父权期待、面子心理等家庭压力的具体表现，通过成长阶段的真实案例，交织个体体验与群体现状，不求严苛学术论证，只为让跨性别女性的痛苦与挣扎被看见，为相似经历者提供情感共鸣。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="https://shitspace.xyz/article/e0c0c949-0a6d-40cf-823e-2c0ac16b22e6" target="_blank" rel="noopener">本文期刊页面</a>
      <a class="btn btn-ghost" href="https://github.com/wujx3433/Self-within-Iron-Frames-The-Self-Identity-Dilemma-of-Transgender-Women-Under-High-Pressure-Family" target="_blank" rel="noopener">本文GitHub仓库</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">03</span>
    </div>
    <h3 class="work-title"><a href="./合身.html" target="_blank" rel="noopener">合身</a></h3>
    <div class="work-desc">
      <p>五年前，我站在药店门口，手心出汗，以为那是一扇通往另一个身份的门。</p>
      <p>后来我才明白，门从未上锁。</p>
      <p>从身体的变化，到欲望与关系的迟疑，我一步步学会的，不是成为谁，而是停止审查自己。</p>
      <p>这是一段关于恐惧、规训与允许的成长记录。</p>
    </div>
    <div class="work-actions">
      <a class="btn btn-primary" href="./合身.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/合身.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">04</span>
    </div>
    <h3 class="work-title"><a href="./予我.html" target="_blank" rel="noopener">予我</a></h3>
    <div class="work-desc">
      <p>一次搬家，让“我”回到七年前。</p>
      <p>那个被嘲笑、被剪短头发、把秘密写在草稿纸上的孩子，正坐在出租屋里做着数学题。</p>
      <p>她不知道，未来的自己已经站在门口。</p>
      <p>一顿晚饭，一面镜子，一根发圈。</p>
      <p>当过去与未来相拥，勇敢便不再是口号，而是一场双向奔赴的确认。</p>
    </div>
    <p class="work-music"><span class="work-music-label">🎵 原创音乐联动</span><a href="/blog-docs/20%20Mar%202026%20【洛天依ACE原创】给我亲爱的前同桌元步欣.html">洛天依ACE原创：给我亲爱的前同桌元步欣</a></p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./予我.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/予我.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">05</span>
    </div>
    <h3 class="work-title"><a href="./褶皱里的光.html" target="_blank" rel="noopener">褶皱里的光</a></h3>
    <p class="work-desc">这是一个讲述高中生施小庭在秩序与凝视中成长的故事。她在性别错位的困惑、校园的嘲弄与家庭的压力之间，将自己锁进安静的书写世界。一次偶然的误解与一张迟来的纸条，让她第一次意识到“被看见”未必等于“被定义”。在电场般交错的目光与情感里，她学会承认内心的褶皱，也在晚霞下，悄然拾起属于自己的光。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./褶皱里的光.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/褶皱里的光.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">06</span>
    </div>
    <h3 class="work-title"><a href="./白色废墟.html" target="_blank" rel="noopener">白色废墟</a></h3>
    <p class="work-desc">这是一个发生在“一天之内”的故事。被迫剪发、被迫停药的跨性别者，在家庭、身体与信念的重压下行走、清洗、入睡。梦境曾是最后的避难所，却在夜里失效。无需选择，结果已然发生——当身体背叛意志，尊严与自我在白色的废墟中崩塌。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./白色废墟.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/白色废墟.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">07</span>
    </div>
    <h3 class="work-title"><a href="./某一本日记.html" target="_blank" rel="noopener">某一本日记</a></h3>
    <p class="work-desc">从一位患病少年的视角中，讲出了社会对于精神病的误解、冲突与压迫……</p>
    <p class="work-alert work-alert--amber">请注意：本文一切内容均不构成任何医疗建议！</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./某一本日记.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/某一本日记.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">08</span>
    </div>
    <h3 class="work-title"><a href="./绝妙的互换术.html" target="_blank" rel="noopener">绝妙的互换术</a></h3>
    <p class="work-desc">一项以“灵魂互换”为名的临床试验，试图以科学语言解释灵魂、性别与伦理。当真理被实验室封存，人性的裂缝开始渗出。</p>
    <p class="work-alert work-alert--amber">请注意：本文一切内容均不构成任何医疗建议！</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./绝妙的互换术.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/绝妙的互换术.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">09</span>
    </div>
    <h3 class="work-title"><a href="./我见新天新地.html" target="_blank" rel="noopener">我见新天新地</a></h3>
    <p class="work-desc">这是一部以现实为起点、以形而上为归宿的小说，它以冷静的叙述方式剖开温柔的真相，也是一首献给被误解的灵魂、仍选择温柔以待的人的安魂曲。</p>
    <p class="work-alert work-alert--rose">请注意：本小说涉及<strong>精神健康</strong>、<strong>家庭冲突</strong>、<strong>医疗</strong>与<strong>转生</strong>等敏感话题，内容较为沉重。阅读时请根据自身心理状态酌情选择。如有相关困扰，请及时寻求专业帮助与支持。</p>
    <p class="work-alert work-alert--amber">请注意：本文一切内容均不构成任何医疗建议！</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./我见新天新地.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/我见新天新地.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">10</span>
    </div>
    <h3 class="work-title"><a href="./施救者.html" target="_blank" rel="noopener">施救者</a></h3>
    <p class="work-desc">这是一部以第三人称视角展开的成长小说，讲述了主角陈远从童年到大学的心理历程。故事聚焦于他对自身身份、性别与社会期待的细微感知，以及在日常生活中的孤独与悄然幻想。通过群聊中的陌生群体、青春期的观察与内心片段，小说探索了个体与群体、真实与自我之间微妙而深沉的情感张力。文字温婉而细腻，关注成长中的隐秘心理与微小瞬间，为读者呈现一种带有思考与同理心的内心世界。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./施救者.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/施救者.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">11</span>
    </div>
    <h3 class="work-title"><a href="./在什么时候人才不会对自己说谎.html" target="_blank" rel="noopener">在什么时候人才不会对自己说谎</a></h3>
    <p class="work-desc">本篇以细腻的笔触，描绘了跨性别者在真实生活中的相遇与陪伴。故事通过亲密互动与心理碰撞，展现了主人公在性与自我认同之间的探索与成长。它不仅关注身体的变化，更深入刻画了跨性别者在情感、身份和自我接纳上的挣扎与蜕变，温柔而真诚地呈现了“成为自己”的旅程。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./在什么时候人才不会对自己说谎.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/在什么时候人才不会对自己说谎.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">12</span>
    </div>
    <h3 class="work-title"><a href="./戊酸雌二醇致这具身体的一封信.html" target="_blank" rel="noopener">戊酸雌二醇致这具身体的一封信</a></h3>
    <p class="work-desc">这是一封来自戊酸雌二醇的“信”，以药物的视角，细腻描绘了一位跨性别者在自我认同、家庭冲突、成长蜕变中的真实经历。故事融合了温柔的陪伴、痛苦的挣扎与勇敢的追寻，展现了在孤独与希望交织下，主人公如何一步步走向自我和新生。</p>
    <p class="work-alert work-alert--amber">请注意：本文一切内容均不构成任何医疗建议！</p>
    <p class="work-music"><span class="work-music-label">🎵 原创音乐联动</span><a href="/blog-docs/25%20Apr%202026%20【初音未来V6原创曲】素颜之花.html">初音未来V6原创曲：素颜之花</a></p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./戊酸雌二醇致这具身体的一封信.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/戊酸雌二醇致这具身体的一封信.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">13</span>
    </div>
    <h3 class="work-title"><a href="./关于控制高校跨性别毒素外扩的研究报告（修订版）.html" target="_blank" rel="noopener">关于控制高校跨性别毒素外扩的研究报告（修订版）</a></h3>
    <p class="work-desc">本篇报告以冷峻而锋利的笔触，剖析了高校环境中跨性别群体所遭遇的复杂困境。作者以极为理性、客观的报告体裁，摒弃冗余修饰，直面现实，将一个极为特殊的视角呈现于读者面前。通过对校园生活细致入微的观察与分析，报告揭示了跨性别者在制度、文化与人际交往层面所遭遇的种种障碍与挑战。全篇以冷静、克制的语调，力图让读者在理性审视的同时，感受到困境背后的深层张力与现实冲突。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./关于控制高校跨性别毒素外扩的研究报告（修订版）.html" target="_blank" rel="noopener">阅读全文</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">14</span>
    </div>
    <h3 class="work-title"><a href="./消失的姐姐.html" target="_blank" rel="noopener">消失的姐姐</a></h3>
    <p class="work-desc">这是一篇以真实经历为底色的成长小说，讲述了主人公与“姐姐”在网络相识、相知、相伴的温暖与苦难。两人在彼此的陪伴中获得了珍贵的情感支持和安全感。故事细腻描绘了她们共同面对家庭压力、社会偏见、疾病困扰的过程。小说以真挚的笔触展现了跨性别、心理健康与亲情的复杂交织，温柔而深刻，令人动容。</p>
    <p class="work-alert work-alert--rose">请注意：本小说涉及<strong>精神健康</strong>、<strong>家庭冲突</strong>与<strong>转生</strong>等敏感话题，内容较为沉重。阅读时请根据自身心理状态酌情选择。如有相关困扰，请及时寻求专业帮助与支持。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./消失的姐姐.html" target="_blank" rel="noopener">阅读全文</a>
      <a class="btn btn-ghost" href="./vertical/消失的姐姐.html" target="_blank" rel="noopener">竖排阅读</a>
    </div>
  </article>
  <article class="work">
    <div class="work-head">
      <span class="work-status work-status--done">已完结</span>
      <span class="work-index">15</span>
    </div>
    <h3 class="work-title"><a href="./散文《困》.html" target="_blank" rel="noopener">散文《困》</a></h3>
    <p class="work-desc">这是一篇创作于作者高中时期的作品，全文以独特的形式文学手法展开，通过结构、语言和意象的巧妙安排，展现了对“困”这一主题的深刻思考。文章借助形式上的创新与讽刺，探讨了个体在现实与自我之间的挣扎与困顿，通过反复、跳跃的句式和意象，营造出一种压抑、迷茫的氛围，巧妙地讽刺了社会与个人之间的隔阂与无力感。整篇散文以文学形式为载体，表达了对困境的感受与反思，体现了作者在高中时期对文学表现力的探索与尝试。</p>
    <div class="work-actions">
      <a class="btn btn-primary" href="./散文《困》.html" target="_blank" rel="noopener">阅读全文</a>
    </div>
  </article>
</div>

## 许可协议与著作权

<div class="novel-paper">
  <p class="paper-copy">Copyright © Zn.</p>
  <p>在无额外说明的情况下，本仓库内所有由wujx3433创作的作品，在转载时均需要遵循<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>（即署名-非商业性使用-相同方式共享）协议。</p>
  <p class="paper-badge"><img src="https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png" alt="CC BY-NC-SA 4.0" width="88" height="31" loading="lazy"></p>
</div>

## 反馈与交流

<p class="novel-lead">欢迎通过 Issues 或邮箱联系作者，提出建议或交流感受。</p>

<div class="novel-contacts">
  <a class="contact-card" href="mailto:wujx3433@gmail.com">
    <span class="contact-ico">📬</span>
    <span class="contact-text"><span class="contact-label">作者的电子邮箱</span><span class="contact-value">wujx3433@gmail.com</span></span>
  </a>
  <a class="contact-card" href="https://t.me/ZnP_mansion" target="_blank" rel="noopener">
    <span class="contact-ico">📢</span>
    <span class="contact-text"><span class="contact-label">作者的 Telegram 频道</span><span class="contact-value">点击加入</span></span>
  </a>
</div>

## FAQ

<div class="faq-list">
  <details class="faq-item">
    <summary>作品会持续更新吗？</summary>
    <div class="faq-body"><p>目前标记为<b>（未完结）</b>的作品仍在连载中，作者会不定期更新内容，可以<a href="https://t.me/ZnP_mansion" target="_blank" rel="noopener">加入作者的Telegram频道</a>来获取最新通知，也可以通过频道的群组来向作者催更或贡献好点子。</p></div>
  </details>
  <details class="faq-item">
    <summary>可以投稿或合作吗？</summary>
    <div class="faq-body"><p>目前作者并不接受直接使用 Pull Requests 功能直接接受投稿，但作者依旧欢迎各位有好点子的朋友与我共同探讨关于成长的话题，说不定你的创意就会被我写进正文中。<br>如果您提供的创意足够丰富，您或许可以成为某篇文章的共同创作者。</p></div>
  </details>
  <details class="faq-item">
    <summary>如何保护个人隐私？</summary>
    <div class="faq-body"><p>文中的部分情节虽取材自作者的亲身经历，但并不完全有现实原型。请勿对文中角色或事件进行现实追查，尊重作者及相关人物隐私。<br>文中角色的姓名均为作者虚构，与现实并无任何联系。</p></div>
  </details>
  <details class="faq-item">
    <summary>作品是否包含真实医学或心理建议？</summary>
    <div class="faq-body"><p>本仓库所有内容均为虚构或个人经历分享，不构成任何医学或心理健康建议。如有相关困扰，请<strong>务必</strong>寻求专业帮助。作者不会对模仿文中情节而造成的一切后果负责。</p></div>
  </details>
  <details class="faq-item">
    <summary>未成年人可以阅读这些作品吗？</summary>
    <div class="faq-body"><p>本仓库内容因包含性、性别等争议性较强的内容，建议18岁及以上读者阅读。人类幼崽<strong>请不要</strong>阅读。</p></div>
  </details>
  <details class="faq-item">
    <summary>可以将作品用于商业用途吗？</summary>
    <div class="faq-body"><p>所有作品均遵循<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>（即署名-非商业性使用-相同方式共享）协议，仅允许非商业性使用。商业用途请联系作者获得授权。</p></div>
  </details>
  <details class="faq-item">
    <summary>如何反馈错别字或内容问题？</summary>
    <div class="faq-body"><p>欢迎通过 Issues 区提交错别字、内容建议或其他问题，作者会及时修订和回复。</p></div>
  </details>
</div>
