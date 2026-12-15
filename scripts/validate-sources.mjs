import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sourcesPath = resolve(__dirname, '../src/data/sources.json');
const bookshelfPath = resolve(__dirname, '../src/components/Bookshelf.tsx');

const sources = JSON.parse(readFileSync(sourcesPath, 'utf-8'));
const bookshelfSource = readFileSync(bookshelfPath, 'utf-8');

const VALID_VERDICTS = new Set(['direct', 'trace', 'avoid']);
const VALID_GENRE_CATEGORIES = new Set([
  'zhengshi',
  'benmo',
  'biannian',
  'zhengshu',
  'leishu',
  'biji',
  'weiyanyi',
]);
const VALID_RELATIONS = new Set(['trace', 'parallel', 'derived']);

const errors = [];
const byId = new Map();

for (const item of sources) {
  if (!item.id || typeof item.id !== 'string') {
    errors.push(`发现缺少有效 id 的条目: ${JSON.stringify(item.title)}`);
    continue;
  }
  if (byId.has(item.id)) {
    errors.push(`存在重复 id: "${item.id}"`);
    continue;
  }
  byId.set(item.id, item);

  if (!VALID_VERDICTS.has(item.verdict)) {
    errors.push(`[${item.id}] 无效 verdict: "${item.verdict}"`);
  }
  if (!VALID_GENRE_CATEGORIES.has(item.genreCategory)) {
    errors.push(`[${item.id}] 无效 genreCategory: "${item.genreCategory}"`);
  }
  if (!Array.isArray(item.crossRefs)) {
    errors.push(`[${item.id}] 缺少必需字段 crossRefs（必须为数组，无引用时为 []）`);
  }
}

for (const item of sources) {
  if (!Array.isArray(item.crossRefs)) continue;

  const seenTargets = new Set();

  for (const ref of item.crossRefs) {
    if (!ref.label || typeof ref.label !== 'string') {
      errors.push(`[${item.id}] crossRefs 中存在缺少 label 的条目`);
    }
    if (!VALID_RELATIONS.has(ref.relation)) {
      errors.push(`[${item.id}] crossRefs 中存在无效 relation: "${ref.relation}"`);
    }
    if (!ref.sourceId) continue;

    if (ref.sourceId === item.id) {
      errors.push(`[${item.id}] 不能自引用自身 (${ref.sourceId})`);
      continue;
    }
    if (seenTargets.has(ref.sourceId)) {
      errors.push(`[${item.id}] 存在重复交叉引用目标 "${ref.sourceId}"`);
      continue;
    }
    seenTargets.add(ref.sourceId);

    const target = byId.get(ref.sourceId);
    if (!target) {
      errors.push(`[${item.id}] 引用了不存在的 sourceId: "${ref.sourceId}" (${ref.label})`);
      continue;
    }

    const hasReverse = Array.isArray(target.crossRefs)
      && target.crossRefs.some((r) => r.sourceId === item.id);

    if (!hasReverse) {
      errors.push(
        `违反双向相互引用约束: [${item.id}](《${item.title}》) 引用了 [${target.id}](《${target.title}》)，但 [${target.id}] 未反向引用 [${item.id}]`
      );
    }
  }
}

// 校验 Bookshelf.tsx 中引用的 bookIds 是否均存在于 sources.json
const bookIdsBlocks = [...bookshelfSource.matchAll(/bookIds:\s*\[([^\]]*)\]/g)];
for (const block of bookIdsBlocks) {
  const ids = [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const id of ids) {
    if (!byId.has(id)) {
      errors.push(`Bookshelf.tsx 引用了不存在的 bookId: "${id}"`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ 文献数据结构校验失败：');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`✓ 文献数据结构校验通过（共 ${sources.length} 部典籍，所有库内交叉引用均满足双向约束）`);
