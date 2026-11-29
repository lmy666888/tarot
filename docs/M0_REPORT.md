# Tarot M0 — 审计与初始化报告

日期：2026-11-28（America/New_York）。状态：M0 工程交付已实现，等待 Owner 审阅；版权、规定 viewport 与移动端视觉验收仍有未完成项。未进入 M1–M8。

## 1. Milestone

M0 — Foundation & Asset Audit。此报告只验收项目基础和素材，不代表最终产品视觉、业务或性能已通过。

## 2. Scope

已执行：实际目录检查、独立本地仓库、81 项素材核验、显式 78 牌映射、原始文件保护、无损派生资源、自动完整性/版权检查、技术选型、长期规范和诊断浏览器检查。未执行：M1 设计系统、首页、抽牌、3D、牌义、AI、持久化和部署。

## 3. Implementation Summary

实际 Snowmate：`/Users/mingyi/Projects/snowmate`；新 Tarot：`/Users/mingyi/Projects/tarot`。独立 `.git`、Python `.venv`、requirements 和 npm lock；未添加 remote，未部署。没有修改 Snowmate、Vibe Learning AI 或其他现有项目。审计服务仅绑定 127.0.0.1:4317，QA 后关闭。

素材来源：`/Users/mingyi/Downloads/大三project3 网页素材`。保留原文件，复制至 assets/originals 并保留原文件名和时间戳；所有 81 份原文件 SHA-256 与副本一致。派生输出独立保存，不缩放、不裁切、不改色、不 AI 重绘。提供能复跑的处理和审计脚本。

## 4. Files Created / Modified

仅新建 Tarot 仓库内文件及本次 chat 的 work/outputs。关键文件：AGENTS.md；README.md；docs/MASTER_PROMPT.txt（原始 brief 的完整副本）；PRODUCT_SPEC、DESIGN_SYSTEM、ART_DIRECTION、ASSET_MANIFEST、ANIMATION_SPEC、ARCHITECTURE、ROADMAP、ACCEPTANCE_CRITERIA、DECISIONS、M0_REPORT；asset-manifest.json；scripts/audit_assets.py、process_assets.py；tests/test_assets.py；requirements.txt、package.json、package-lock.json、.env.example、.gitignore；81 个原始副本、81 个无损 WebP；public/audit.html 诊断页和 docs/evidence。

## 5. Asset Verification

| 类别 | 期待 | 已找到并视觉核验 |
|---|---:|---:|
| Major | 22 | 22 |
| Swords | 14 | 14 |
| Wands | 14 | 14 |
| Cups | 14 | 14 |
| Pentacles | 14 | 14 |
| Background / Back / Decoration | 3 | 3 |
| 合计 | 81 | 81 |

源目录另有三个 .DS_Store，已排除。实际格式：51 JPEG、29 WebP、1 PNG。每张牌均查看图像/数量/人物或标题；映射写入 ASSET_MANIFEST.md 和机器 manifest，未仅凭前缀推断。确认 B=宝剑、Q=权杖、S=圣杯；V10.JPG=星币十，S10.JPG=圣杯十。Strength VIII、Justice XI 正确。

缺失 0；重复 ID 0；原始字节重复 0；无法解码 0；路径大小写错误 0；视觉核验后的错分类 0。牌义知识库尚未建立。视觉身份核验并非自动语义识别算法。

三个装饰：背景 736×919，浅灰织锦图案；卡背 1116×1915，浅色金色放射花纹；阅读装饰 1645×3146、RGBA、alpha 0–255，具有真实透明通道。实际素材不同于深色星空想象，M1 必须以它们为基础校准。

全部 81 项 licenseStatus=unverified-owner-provided；未提供具体来源或许可文件，不能据 RWS 历史推断本批扫描/装饰图的权利。

## 6. Architecture Decisions

建议应用采用 Next.js App Router + React + TypeScript；CSS Custom Properties/Tailwind；优先 CSS 3D + Canvas2D，必要时再引入按需 Motion。暂不引入 Three.js/R3F/Shader：卡牌翻转/倾斜/扇形可用 CSS 完成，先控制启动体积与移动 GPU 开销。SSR 用于壳和静态知识，客户端岛处理仪式与动画。后续 Vitest + Playwright，Vercel 为部署候选，尚未部署或安装应用依赖。

运行环境 Node 24.20.0、npm 12.0.2、Python 3.14.7、Pillow 13.0.0、Git 2.50.1；依赖隔离。Next.js 官方安装文档的 Node 最低要求为 20.9，当前 Node 满足。Motion 官方建议的 lazy feature 模式支持按需加载。这些是选型依据，不是产品包体测量。

参考：[Next.js 官方安装文档](https://nextjs.org/docs/app/getting-started/installation)、[Motion 体积优化](https://motion.dev/docs/react-reduce-bundle-size)、[LazyMotion](https://motion.dev/docs/react-lazy-motion)。具体应用版本在获批实施阶段固定。

业务、随机算法、动画、主题、牌义和 AI 分离；五元素共享渲染器；随机结果不可变且 AI 不可改牌；状态机防重复点击；付费 API 单独审批；无音频正式素材，接口留待后续。

## 7. Visual Evidence

docs/evidence/contact-major.jpg、contact-B/Q/S/X.jpg 是逐牌审阅联系表；contact-decorative.jpg 是装饰联系表。它们是审计辅助图，不是产品截图。

真实浏览器审计页：audit-desktop.jpg（1101×900）和 audit-mobile.jpg（截图实际 390×771，DOM 报告 390×844）。final-viewports.json 记录 DOM 数值。移动截图存在明显缩放和裁切不一致，不可用作视觉通过证据。browser-checks.json 记录请求与实际 viewport 差异。初次失败的尺寸尝试仅保留为诊断证据，不标为正式验收截图。

## 8. Desktop Results

已在真实 Codex IAB 浏览器打开本地诊断页；1101×900 截图中原背景、卡背、透明装饰及牌面正常显示，比例保持，DOM 无横向溢出。81 条素材记录出现在页面中。此页刻意使用普通诊断样式，不是 M1 设计提案。1920×1080、1440×900、1280×720 的请求被浏览器额外缩放，未获得可确认的规定尺寸验收，不计通过。

## 9. Mobile Results

390×844 DOM 记录显示无横向溢出；但截图渲染与 DOM 尺寸不一致并裁切，移动视觉检查未通过。768×1024 DOM 尺寸也有记录，但截图同样不能作为可靠验收。没有物理手机、触摸或移动 GPU 测试；M0 没有产品交互。

## 10. Test Results

| 检查 | 状态 | 说明 |
|---|---|---|
| 81 项解码/尺寸/路径大小写/哈希/像素保真 | Passed | audit_assets.py，原图与派生 RGBA 像素完全相同 |
| 78 牌 ID、分类/序号、缺失/重复、视觉记录 | Passed | 全部完整；视觉审阅记录单独保存 |
| 8 项单元测试 | Passed | 实际素材、版权 gate、缺牌、重复 ID/哈希、错分类、缺文件、未审阅 |
| 81 项原来源与归档副本哈希 | Passed | Downloads 原件未改变 |
| 无损资源重建 | Passed | process_assets.py 实际复跑；之后重新校验 |
| 发布版权检查 | Failed（预期拦截） | 所有 81 项权利待确认，退出码 1 |
| 桌面诊断视觉 | Partial | 1101×900 可用；三个规定桌面尺寸未完成 |
| 移动诊断视觉 | Failed / 未验收 | DOM 与截图渲染不一致 |
| Typecheck / Lint / Production Build | Skipped | M0 只有 Python 工具和静态诊断页，尚无应用 TS/构建 |
| 业务 Integration / E2E / 随机算法测试 | Not run | 功能尚未实施，M3–M6 相应阶段执行 |
| 真机 / FPS / Web Vitals / 屏幕阅读器 | Not run | 尚无产品；不得将预算当作实测 |

环境：macOS 26.5.1 arm64，本机 Node/Python，Codex 内嵌浏览器；具体浏览器内核版本未核实。完整输出见 docs/evidence。

## 11. Performance Results

原素材共 22,067,537 bytes；保真 WebP 共 49,829,608 bytes，约为原体积 2.26 倍。这是无损基线，尚未达到生产资源体积优化。首屏不会加载全套 78 张是未来要求，不声称产品已实施。

预算（不是测量）：关键压缩 JS≤180KB、CSS≤35KB、首屏图片≤700KB 桌面/≤450KB 手机；桌面目标接近 60FPS；LCP≤2.5s、CLS≤0.1、INP≤200ms。分层动态背景、密度分级、DPR cap、隐藏暂停和按需解码将在批准后实施和测量。未测 LCP/CLS/INP/FPS/内存或真实移动设备表现。

## 12. Known Issues

58 张牌宽度低于 400px，包括全部宝剑/权杖/圣杯及 12 张星币和 4 张大牌。大牌最低：Judgement 235×402、Tower 236×399、Death 284×499、Hanged Man 368×640。边框、纸色和比例并不统一；源画面边缘/标题留白较紧，禁止进一步裁切。灰色低分辨率背景与浅色卡背需要真实 M1 图层融合实验。无损转换体积增大；移动/规定桌面截图仍未通过。

## 13. Risks

高清放大质量受原像素限制；背景暗化与保留构图需要权衡；生产图片压缩需要视觉对比，不能把当前文件名 optimized 当作已优化体积；版权未知阻止发布；浏览器截图异常需要在下个视觉 gate 前解决。没有下载替代素材，没有字体/音频/付费 AI 接入。

## 14. Decisions Requiring Owner Approval

请审阅本 M0 交付和已披露的未完成视觉项，再明确是否批准进入 M1。该阶段停止要求来自 Owner Master Prompt §22/§26：“完成 M0 后停止，等待 Owner 明确批准”，不是 Sites 插件额外审批要求。

建议确认：CSS 3D+Canvas、Next.js/React/TS 的选型；保持实际浅色背景/卡背并采用非破坏性氛围层的 M1 试验范围；当前低清资源继续用于设计验证，是否另有高清原件；提供这批扫描图及三个装饰素材的来源/许可或使用授权说明。缺少高清原件并不允许自动下载替代。M0 素材已齐全，无需重新提供整套 81 文件。

## 15. Recommended Next Milestone

M1 — Art Direction & Design System，仅在 Owner 明确批准后启动。先解决可靠 viewport 截图流程、字体许可与实际素材融合，交付独立 design-system preview、桌面/移动真实截图及动画演示，获得视觉批准后再进入 M2。当前停止，不自动继续。
