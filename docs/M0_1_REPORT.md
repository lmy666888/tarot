> Historical report retained. Superseded by M0_1_RECOVERY_REPORT.md and M1_1_REPORT.md after the Owner-authorized verification recovery.

# M0.1 修复报告 — 验收 gate 尚未通过

日期：2026-11-28（America/New_York）。M0 有条件批准已记录。本轮仅完成 M0.1 工程修复与可执行验证；五个精确 viewport 的浏览器证据仍阻塞，依 Owner 新 brief §2.4 停止，未进入 M1.1。

## 1. Milestone
M0.1 — Remediation Gate。状态：代码与资源检查通过；规定尺寸的响应式视觉验收未通过。不得将 gate 标为完成。

## 2. Scope
已实现审计页响应式容器、质量分级、不放大三档派生资源、有损/无损比较、独立授权登记和新增测试。已尝试五个规定尺寸的真实浏览器测试。未实施动态背景、/design-lab、预设、控制面板、录屏、字体系统或业务功能。

## 3. Implementation Summary
审计页采用 min-width:0、border-box、响应式 grid、aspect-ratio 图框和 object-fit:contain；图片完整容纳，外部容器比例不改变内部画面的比例；不再通过固定宽高拉伸或裁切原画。低宽度下文字允许换行。原文件、原始归档、旧的无损派生与 asset-manifest 不变。

每个素材新增 thumbnail≤160px、standard≤600px、detail≤1200px 宽度的 Q88 WebP；上限始终为真实原宽，保持全幅及透明度，不进行 AI 重绘。审计页加载 standard，点击可访问原来的全分辨率保真基线。提供本地有损/无损比较界面与五次浏览器 decode 测量按钮；后者未成功执行，不能声称浏览器性能通过。

## 4. Files Created / Modified
修改：public/audit.html、AGENTS.md、README.md、package.json、docs/ROADMAP.md、DECISIONS.md。
新增：scripts/process_variants.py、build_audit.py、tests/test_variants.py、data/asset-quality.json、license-register.json、243 个 public/assets/variants 派生文件、ASSET_QUALITY_STRATEGY.md、LICENSE_REGISTER.md、本报告及 M1_1_STATUS.md；新 Owner brief 原文副本和 docs/evidence/m01 测试/基准/截图记录。所有写入仅在 Tarot 新仓库与本 chat work/outputs。

## 5. Asset Verification
81 项源文件 SHA-256 未改变；78 个牌面身份映射、V10.JPG 星币十、S10.JPG 圣杯十及 VIII/XI 编号均沿用核验结果。原有 8 项测试继续通过。

分级（依据 native width，项目阈值，不是行业画质认证）：high≥1000px、medium 400–999px、low<400px。78 张牌中 high 12、medium 8、low 58；81 项总计 high 14、medium 9、low 58。每张真实尺寸与三档尺寸/字节/哈希均写入机器登记表。新增测试逐一验证 243 个文件可解码、尺寸/比例正确、哈希一致、未放大。

## 6. Architecture Decisions
保持现有独立本地仓库与 Python/Pillow 处理链，未为未过 gate 的 M1.1 安装应用或 WebGL 依赖。以数据登记区分原始 manifest、质量/派生策略与授权证据。资源再生成不会覆盖已存在的授权登记。脚本可复跑：npm run assets:variants、npm run audit:build、npm test、npm run audit:assets。

未确认权利仅允许本地开发验证；登记分别列出原始艺术作品、具体扫描、重新上色、装饰、字体状态。没有对 RWS 原作或本批文件做公有领域/商业许可断言。原有 release gate 继续拦截 81 项未知许可；无公开部署、商业发布或远程仓库。

## 7. Visual Evidence
真实浏览器：Codex IAB。viewport-attempts.json 保存请求/实际 CSS viewport、DPR 与溢出结果；requested-1920/1440/1280/768/390.jpg 是失败尝试的原始截图，文件名表示请求宽度，绝不表示截图已满足该尺寸。viewport-blocker.jpg 是这些真实截图的带标签汇总，不是 UI 效果图。

browser-image-verification.json 记录页面实际执行 81 次 decode 的结果：count=81、failures=[]，执行时 viewport=516×290，非规定尺寸，不能泛化为五尺寸通过。

codec-title-comparison.jpg 对比 Fool、Tower、Ace of Swords 的牌名细节；这是派生资源局部放大审阅辅助图，不是浏览器截图或高清修复。原始与 Q88 都完整保留；裁剪仅用于对比图，不是修改牌面资源。

## 8. Desktop Results
| 请求 | 实际 CSS viewport | 结果 |
|---|---|---|
| 1920×1080 | 516×290 | 不符合目标尺寸，未通过 |
| 1440×900 | 387×242 | 不符合目标尺寸，未通过 |
| 1280×720 | 344×193 | 不符合目标尺寸，未通过 |

实际渲染的这三个窄 viewport 均未报告横向溢出，但不能作为目标桌面验收。实际 DPR=3.7200000286，初始未覆盖 viewport 时曾报告 7.4400000572。能确认控制面返回值不等于请求值，尚未定位浏览器内部原因；不把推测当作根因。

## 9. Mobile Results
| 请求 | 实际 CSS viewport | 结果 |
|---|---|---|
| 768×1024 | 206×275 | 不符合目标尺寸，未通过 |
| 390×844 | 104×226 | 不符合目标尺寸，未通过 |

以上实际 viewport 未报告横向溢出。不能确认规定手机尺寸下完整画面、标题和罗马数字的视觉验收。支持的 viewport.reset、正常缩放快捷键未恢复；未使用 CSS 反向缩放伪造目标尺寸。尝试 Safari 原生复核时控制输入两次中断，未成功打开/测试目标页。没有物理手机测试。

## 10. Test Results
| 检查 | 状态 |
|---|---|
| 原有 8 项完整性/异常/许可 gate 单元测试 | Passed |
| 新增全部 243 派生文件尺寸、比例、哈希及解码检查 | Passed |
| 新增 58 张低清分级检查 | Passed |
| 新增源目录原文件 SHA-256 检查 | Passed |
| 新增授权字段分离/仅本地使用检查 | Passed |
| npm test 合计 12 tests | Passed，4.173s，本次环境 |
| 原始 81 项无损保真 audit | Passed |
| 浏览器实际 81 张 decode | Passed，实际 516×290 |
| 五个规定尺寸的浏览器 gate | Failed / blocked，实际尺寸不匹配 |
| 发布许可 gate | Failed，预期拦截未知授权 |
| TypeScript typecheck / app lint / production build | Skipped，尚无应用实现 |
| M1.1 E2E、动态/暂停/降级/内存/FPS/录屏 | Not run，未获条件进入 |

环境：macOS 26.5.1 arm64，Python 3.14.7/Pillow 13.0.0、Node 24.20.0/npm 12.0.2；Codex 内嵌浏览器内核版本未核实。无浏览器源码或安全设置修改，无绕过控制面的自动化。

## 11. Performance Results
| 资源集 | 总字节（81 项） |
|---|---:|
| 源文件 | 22,067,537 |
| 既有无损基线 | 49,829,608 |
| Q88 thumbnail | 1,400,666 |
| Q88 standard | 6,753,062 |
| Q88 detail | 12,120,498 |

Q88 detail 比无损基线减少约 75.68%；部分大图同时降至≤1200px，不能把全部差值归因于 codec。低清图不会因 detail 命名而增加真实细节。

CPU 解码：每素材缓存字节，在 Pillow 中 7 次解码取中位数，再取 81 项中位数，无损 1.860ms，Q88 1.749ms。完整逐素材数据/PSNR 在 codec-benchmark.json。只代表本机 CPU 测量，不是浏览器 GPU、网络、FPS 或交互性能；未声称统计显著或普遍更快。

视觉观察：三张牌名样本 Q88 有轻微软化，牌名仍可辨认，低清纹理限制依然可见。PSNR 只作数值参考，不能代替全牌艺术验收。所有 Q88 素材仍为本地候选，未标为最终生产资产。LCP/CLS/INP/FPS、frame time 和真实移动性能未测量。

## 12. Known Issues
浏览器实际 viewport 与请求持续不符，阻塞 gate。截图裁切/缩放的根因尚未修复，不能仅凭 CSS 修复声明已通过。58 张低清图、背景像素限制、全牌 Q88 艺术验收及 81 项许可核验继续保留。无损基线仍大，但提供了独立、更小的可选派生集，没有删除保真版本。

## 13. Risks
绕过尺寸 gate 会让后续 M1.1 艺术验收失真，因此不继续。未知许可不影响已授权本地验证，但禁止公开分发。CPU 结果不能用于推断真实移动 GPU。过小 viewport 的无溢出不能证明目标尺寸视觉正确。

## 14. Decisions Requiring Owner Approval
此处没有重复申请已经授予的 M1.1 权限。进入条件仍是 M0.1 精确 viewport 功能验收通过；未达到条件时必须停止，来源为用户本次 brief §2.4：“如果 M0.1 仍存在阻塞性缺陷，停止并报告”。不是 skill 附加审批要求。

本轮没有三个视觉预设、最终背景样式或可供选择的参数，不代替 Owner 决定审美。素材来源/许可与未来高清原件可后续补充；低清问题按 Owner 指令不单独阻塞 M1。

## 15. Recommended Next Milestone
先恢复可靠的浏览器 viewport/截图通道，再对这份已修复审计页完成五个规定尺寸的功能与视觉验收。通过后直接执行已授权 M1.1，无需再次批准；目前 M1.1 状态为 not started。

本地检查方式：cd /Users/mingyi/Projects/tarot && npm run preview:audit，然后访问 http://127.0.0.1:4317/audit.html。报告生成后测试服务器停止，以上命令可重新启动。尚无 /design-lab URL，不能提供不存在的页面或伪造录屏。

本次 Git commit hash 见交付消息及 git log -1；独立仓库，无 remote。
