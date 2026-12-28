/**
 * 竖排副本生成器
 *
 * 唯一需要手写的来源：novel-docs/<作品>.md（横排，frontmatter layout: doc）。
 * 构建/开发时自动派生：novel-docs/vertical/<作品>.md（仅把 layout 换成 Vertical）。
 * 竖排目录整体是生成物，不进 Git（见 .gitignore）。
 *
 * frontmatter 写 `vertical: false` 可跳过派生（例如 PDF 阅读页、草稿）。
 *
 * 用法：
 *   node .vitepress/scripts/sync-vertical.mjs           同步（写入 / 删除过期副本）
 *   node .vitepress/scripts/sync-vertical.mjs --check   只检查，不同步则退出码 1
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(HERE, '..', '..');
const GENERATED_BANNER =
  '<!-- 本文件由 .vitepress/scripts/sync-vertical.mjs 从横排原稿自动生成，请勿手改；要改请改 novel-docs/ 下的原稿 -->\n';

/** 把一份横排原稿转成竖排副本；不该派生时返回 null */
function toVerticalSource(content) {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/);
  if (!fm) return null;
  const fields = fm[1];
  if (/^vertical:\s*false\s*$/m.test(fields)) return null;

  let header = fm[0];
  if (/^layout:/m.test(fields)) {
    header = header.replace(/^layout:[^\r\n]*/m, 'layout: Vertical');
  } else {
    header = header.replace(/\r?\n---$/, (closing) => `\nlayout: Vertical${closing}`);
  }

  const rest = content.slice(fm[0].length);
  const eol = content.startsWith('\r\n') ? '\r\n' : '\n';
  const sepLine = rest.match(/^\r?\n/);
  return header + (sepLine ? sepLine[0] : eol) + GENERATED_BANNER + rest.replace(/^\r?\n/, '');
}

export function syncVertical(options = {}) {
  const {
    root = DEFAULT_ROOT,
    check = false,
    quiet = false,
  } = options;

  const docsDir = path.join(root, 'novel-docs');
  const outDir = path.join(docsDir, 'vertical');

  const result = { written: [], removed: [], unchanged: [], skipped: [] };

  if (!fs.existsSync(docsDir)) {
    if (!quiet) console.warn(`[vertical] 找不到 ${docsDir}，跳过`);
    return result;
  }

  /** @type {Map<string, string>} basename -> 期望内容 */
  const expected = new Map();
  for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    if (entry.name === 'index.md') continue;
    const source = fs.readFileSync(path.join(docsDir, entry.name), 'utf8');
    const output = toVerticalSource(source);
    if (output === null) {
      result.skipped.push(entry.name);
      continue;
    }
    expected.set(entry.name, output);
  }

  if (!fs.existsSync(outDir)) {
    if (check) {
      for (const name of expected.keys()) result.written.push(name);
      if (!quiet) console.error(`[vertical] 竖排目录不存在，缺少 ${expected.size} 个生成页`);
      return result;
    }
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const [name, output] of expected) {
    const target = path.join(outDir, name);
    let current = null;
    try {
      current = fs.readFileSync(target, 'utf8');
    } catch {
      /* 文件不存在 */
    }
    if (current === output) {
      result.unchanged.push(name);
      continue;
    }
    result.written.push(name);
    if (!check) fs.writeFileSync(target, output, 'utf8');
  }

  // 清理不再对应任何原稿（或已标记 vertical: false）的过期副本
  for (const entry of fs.readdirSync(outDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    if (expected.has(entry.name)) continue;
    result.removed.push(entry.name);
    if (!check) fs.unlinkSync(path.join(outDir, entry.name));
  }

  if (!quiet) {
    if (check) {
      if (result.written.length || result.removed.length) {
        console.error(
          `[vertical] 竖排副本与原稿不同步：需生成/更新 ${result.written.length} 个，需删除 ${result.removed.length} 个`
        );
        for (const n of result.written) console.error(`  - 生成/更新 ${n}`);
        for (const n of result.removed) console.error(`  - 删除 ${n}`);
      } else {
        console.log(`[vertical] 竖排副本与原稿一致（${result.unchanged.length} 个）`);
      }
    } else {
      console.log(
        `[vertical] 竖排页已同步：写入 ${result.written.length}，删除 ${result.removed.length}，未变 ${result.unchanged.length}` +
          (result.skipped.length ? `，跳过 ${result.skipped.length}（frontmatter 标记 vertical: false）` : '')
      );
    }
  }
  return result;
}

const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (invokedDirectly) {
  const check = process.argv.includes('--check');
  const result = syncVertical({ check });
  if (check && (result.written.length || result.removed.length)) process.exit(1);
}
