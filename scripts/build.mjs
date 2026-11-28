import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
mkdirSync(join(root, 'dist'), { recursive: true });

// 单文件应用：源码就是 dist/index.html，若根目录有 src/index.html 则覆盖过去
const src = join(root, 'src', 'index.html');
const target = join(root, 'dist', 'index.html');
if (existsSync(src)) copyFileSync(src, target);

if (!existsSync(target)) {
  console.error('[build] dist/index.html 不存在，请先放入前端文件');
  process.exit(1);
}
console.log('[build] dist/index.html', (statSync(target).size / 1024).toFixed(0) + ' KB');
