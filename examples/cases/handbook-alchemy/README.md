# 案例 · 设计炼金室（handbook-alchemy）

> **演示虚构案例**：展示「设计规范图鉴」（`design-handbook`）风格的完整写法。文中的 Blueprint、Tint、Papyrus、Hearth、Forge、Fable 六个工具及其色号、界面均为演示虚构口径；版式结构蒸馏自真实参考「vibecoding 设计工具手册」（快乐的小阿芸，见 [style-cases](../../references/style-cases/README.md)「设计规范图鉴」）。

## 这套案例演示什么

- **主题** `handbook`：暖米纸底 + 深墨衬线标题 + 陶土橙强调
- **卡片变体** `handbook`：报头 + 大衬线序号 + 界面橱窗 + 三色色卡 + 要点胶囊，一期一条规范
- **hero 类型** `swatches`：色卡行（色块 + 名称 + 色号）
- **连载结构**：总览卡 → 6 条规范卡（每条一个橱窗 hero）→ 对比 → 结尾（下期预告）

## 真实使用时怎么替换

1. 每张规范卡的 `path` 指向目标产品的 `DESIGN.md` 真实路径
2. `palette[].hex` 取目标产品官方 CSS 变量 / 设计 token（**色号必须真实**）
3. 有真实官网截图时，`hero` 用 `shot`（存 `ref/`，src 仓库根相对路径），没有才用示意窗并标注
4. 遵守「功能写法」：规范条目只写目标产品材料里归纳得出的，不脑补

## 产出

- `out/`：9 张贴图（1080×1440）+ 文章（cover 2 版 + 3 张正文配图 + 可粘贴 HTML）+ 发布清单
- 样张：`assets/style-specimens/sheet-handbook.png`
