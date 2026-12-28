import path from 'node:path';
import { defineConfig } from 'vitepress';
import mathjax3 from 'markdown-it-mathjax3';
import { syncVertical } from '../scripts/sync-vertical.mjs';

const rootDir = path.resolve(__dirname, '..');

// 横排原稿是唯一手写来源：每次 dev / build 加载配置时，先把竖排副本派生出来
syncVertical({ root: rootDir, quiet: true });

export default defineConfig({
  vite: {
    plugins: [
      {
        name: 'sync-vertical-novels',
        configureServer(server) {
          const docsDir = path.join(rootDir, 'novel-docs');
          const resync = (file: string) => {
            const abs = path.resolve(file);
            // 只监听小说原稿的增删改；竖排目录自身的变更不再触发
            if (path.dirname(abs) !== docsDir || !abs.endsWith('.md')) return;
            try {
              syncVertical({ root: rootDir, quiet: true });
            } catch (error) {
              server.config.logger.error(`[vertical] 同步竖排副本失败：${String(error)}`);
            }
          };
          server.watcher.on('add', resync).on('change', resync).on('unlink', resync);
        },
      },
    ],
  },
  markdown: {
    config: (md) => {
      md.use(mathjax3, {
        tex: {
          inlineMath: [['$', '$'], ['\\(', '\\)']],
          displayMath: [['$$', '$$'], ['\\[', '\\]']]
        }
      });
    }
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => ['mjx-assistive-mml', 'mjx-container'].includes(tag)
      }
    }
  },
  title: "ZnP锌小屋",
  description: "A place to put down my spirits.",
  locales: {
    root: {
      label: 'Chinese',
      lang: 'zh-CN'
    }
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],
  ignoreDeadLinks: true,
  outline: [2, 6],
  lastUpdated: true,
  prev: false,
  next: false,
  themeConfig: {
    nav: [
      { text: '主页', link: '/' },
      { text: '小说', link: '/novel-docs' },
      { text: '博客', link: '/blog-docs' },
      { text: '通联日志', link: '/ham-log' },
      { text: '友情链接', link: '/friends' },
      { text: '本项目', link: 'https://github.com/wujx3433/wujx3433.github.io' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wujx3433' },
      { icon: 'twitter', link: 'https://twitter.com/wujx3433' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/7619378' }
    ],
    footer: {
      message: 'Released under CC BY-NC-SA 4.0 License.',
      copyright: 'Copyright © Zn.'
    },
    search: {
      provider: 'local'
    },
  }
});
