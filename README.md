# 史源鉴 · 历史文献可引用性查询

面向历史学与历史师范学习者的**史料可引用性极简查询工具**。用于快速辨析中国古代文献的史源属性与编纂体例（如纪事本末体、类书、二手通史与正史、实录之间的区别），判断其能否直接作为学术参考文献引用，并提供双向溯源指引。

## 核心特性

- **中式线装典籍书架**：主页按「可直接引用 / 建议溯源 / 不可作为信史引用」三层书架直观呈现代表性典籍，点击书卷即可查看详情。
- **模糊检索与双维度筛选**：支持按书名、别名、作者、朝代、体例搜索，并支持按**可引用状态**与**体例分类**联合筛选。
- **强类型双向交叉引用**：每部文献的 `crossRefs` 明确标注「溯源 / 互参 / 衍生」关系，库内引用支持点击精确跳转；无交叉引用的文献明确显示“暂无”。
- **构建期硬性校验**：内置 `scripts/validate-sources.mjs`，在 `npm run build` 时强制校验枚举合法性、悬空引用及双向相互引用约束。
- **AI 拓展友好**：仓库内置 [SKILL.md](./SKILL.md)，页面右下角「如何拓展」弹窗可直接查看并一键复制完整规范给 AI 助手。

## 技术栈

- **框架**：React 19 + TypeScript + Vite 6
- **样式**：Tailwind CSS v4 + Lucide Icons
- **数据**：纯静态本地 JSON（`src/data/sources.json`，零后端、零 API 依赖）

## 本地开发与校验

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 仅校验文献数据结构与双向引用约束
npm run validate

# 校验数据结构并构建生产版本
npm run build
```

## 部署

本项目为纯静态前端工程，推送至 GitHub 后可直接导入 [Vercel](https://vercel.com/) 零配置一键部署（Build Command：`npm run build`，Output Directory：`dist`）。

## 拓展资料库

如需新增或修改文献条目，请阅读根目录下的 [SKILL.md](./SKILL.md)，并在修改 `src/data/sources.json` 后运行 `npm run validate` 与 `npm run build` 确保双向引用约束通过。

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
