---
name: expand-shiyuan-dataset
description: Guide for AI agents to expand the historical sources dataset (src/data/sources.json) in shiyuan-check while strictly satisfying schema types and bidirectional cross-reference invariants.
---

# 史源鉴（shiyuan-check）文献资料库拓展指南

本 `SKILL.md` 用于指导 AI 编程助手或协作者向 `src/data/sources.json` 新增或修改历史文献条目。

## 1. 核心文件位置

- 数据源：`src/data/sources.json`
- 类型定义：`src/types/source.ts`
- 硬性校验脚本：`scripts/validate-sources.mjs`
- 主页书架展示（可选同步）：`src/components/Bookshelf.tsx`

## 2. 单条文献数据结构（`HistoricalSource`）

每条记录必须包含以下全部字段：

```json
{
  "id": "kebab-case-slug",
  "title": "文献正名（不加书名号）",
  "aliases": ["常见别名1", "常见别名2"],
  "dynasty": "成书朝代",
  "author": "作者或编纂者",
  "genre": "体例展示名称（如：纪传体断代史（正史））",
  "genreCategory": "zhengshi",
  "verdict": "direct",
  "summary": "史源与体例简要判定说明。",
  "crossRefs": [
    { "sourceId": "target-id", "label": "《目标文献》", "relation": "parallel" }
  ],
  "citationNote": "面向学术写作的具体引用建议。"
}
```

### 枚举约束

- **`verdict`（可引用性判定）**：
  - `"direct"`：可直接引用（原始档案、正史、实录、亲历笔记等）
  - `"trace"`：建议溯源、勿直接引（纪事本末体、类书、二手编纂通史等）
  - `"avoid"`：不可作为信史引用（伪书、历史演义、志怪小说等）
- **`genreCategory`（体例筛选枚举）**：
  - `"zhengshi"`：纪传体正史
  - `"benmo"`：纪事本末体
  - `"biannian"`：编年体 / 实录
  - `"zhengshu"`：政书 / 会要
  - `"leishu"`：类书
  - `"biji"`：方志 / 笔记
  - `"weiyanyi"`：伪书 / 演义
- **`crossRefs[].relation`（交叉引用关系）**：
  - `"trace"`：溯源原书（当前文献取材或改编自目标文献）
  - `"parallel"`：互参校勘（两者史料互补或同源对校）
  - `"derived"`：衍生重编（目标文献由当前文献剪裁、汇编或虚构而来）

## 3. 硬性规则：双向相互引用约束

1. **必须存在 `crossRefs` 数组**：若某文献暂无相关交叉引用，必须显式设为 `"crossRefs": []`（前端会展示为“暂无”）。
2. **库内引用必须双向对称**：
   - 若你在文献 A 的 `crossRefs` 中添加了 `{ "sourceId": "B", ... }`，则**必须同时在文献 B** 的 `crossRefs` 中添加对应的反向引用 `{ "sourceId": "A", ... }`。
   - 例如：若 A `trace`（溯源）B，则 B 通常应添加对 A 的 `derived`（衍生）或 `parallel`（互参）引用。
3. **库外文献处理**：若引用的目标文献尚未收录于 `src/data/sources.json`，请**不要填写 `sourceId`**，仅保留 `label` 与 `relation` 即可，避免产生悬空 ID。
4. **禁止自引用与重复引用**：`sourceId` 不能指向自身，同一文献内不能重复引用同一个 `sourceId`。

## 4. 校验与构建（必须执行）

完成 `src/data/sources.json` 修改后，**必须**运行以下命令验证数据结构与 TypeScript 构建：

```bash
npm run validate
npm run build
```

`scripts/validate-sources.mjs` 会自动检查所有枚举值、悬空 `sourceId` 以及双向相互引用约束；若违反任意约束，构建将直接失败并提示具体缺失的反向引用。
