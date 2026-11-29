# M1.1 — Atmospheric Rendering Engine & Visual Design Lab

日期：2026-11-28（America/New_York）。状态：实现及本轮检查已交付，等待 Owner 亲自操作与视觉定向；没有进入 M1.2–M8。M0.1 精确 viewport gate 已通过，恢复报告独立保留。

## 1. Milestone
M1.1 — 完整可调背景引擎与本地视觉实验室。入口：http://127.0.0.1:4317/design-lab 。未创建远程仓库、未公开部署。

## 2. Scope
执行原 Owner M1.1 brief 及新恢复授权的全部核心范围：真实原背景、独立图层、三种预设、实时参数、配置存储/交换、五种预览、降级/暂停/资源释放、截图/真实录屏、实际诊断。没有抽牌业务、翻牌动画、AI、账户、支付、新字体系统、卡牌材质系统或阅读版式。卡牌仅使用实际卡背或 The Star 作为关系检查。

## 3. Implementation Summary
背景原图可辨识：浅灰织锦纹理仍是整个空间的底层，独立运行时亮度/对比度/暗角调节形成深色世界，不覆盖或重绘原文件。暗物质与星云来自连续 FBM + domain-warp GLSL 场，不是模糊圆斑或替换背景。星点与金尘具有不同尺寸、相位、深度、亮度和运动速度。几何使用原创代码绘制轨道、刻度、太阳/月亮与炼金几何，慢速旋转。

三个预设共享一套引擎和配置 schema：

| 候选 | 侧重点 | 主要差异 | 最终状态 |
|---|---|---|---|
| Gothic Sanctuary | 庄严、黑色、暗金、安静 | 克制星云、较暗原纹理、低调几何 | 未选定 |
| Astral Abyss | 深蓝宇宙、流动雾场、纵深 | 更强蓝色噪声细丝、更多远星与尘埃 | 未选定 |
| Golden Arcana | 鎏金、占星圆环、收藏感 | 暖光、较清晰原纹理、更亮细线几何 | 未选定 |

所有修改立即作用于真实渲染。切换预设保留本 session 的各自草稿；Save locally 保存当前配置，刷新恢复。Reset 恢复当前预设默认值，需再次 Save 才覆盖已存配置。Export/Copy/Import 使用版本化 JSON；导入检查完整层、版本、类型、数值范围、整数粒子数、十六进制颜色与未知字段，不接受坏配置。剪贴板不可用时展示可选择 JSON，不伪称复制成功。

控制覆盖：

| 图层 | 实际参数 |
|---|---|
| Background | enabled、opacity、scale、position X/Y、brightness、contrast |
| Depth | enabled、intensity |
| Dark matter | enabled、density、opacity、flow speed、spatial scale、turbulence、color |
| Nebula | enabled、opacity、intensity、motion speed、color |
| Starfield | enabled、count、size、brightness、twinkle |
| Golden dust | enabled、count、size、speed、glow、depth variation |
| Sacred geometry | enabled、scale、opacity、rotation speed、line brightness |
| Parallax | enabled、strength、smoothing、depth intensity |
| Global lighting | enabled、ambient、gold glow、contrast、shadow |
| Vignette | enabled、intensity |

Background only / Card preview / Content preview / Mobile preview / Clean preview 均真实运行。Mobile preview 是390px场景容器，不能替代真正的浏览器 viewport 测试；后者已独立完成。Clean 隐藏开发面板，保留退出入口与 Escape。Content 使用系统 serif 候选文字，仅检查背景上的可读性，M1.2 字体设计未提前实现。

## 4. Files Created / Modified
src/app 的本地 Next routes/layout/CSS；components/atmosphere 的引擎与独立 Layers；components/design-lab 的实验室/控制面板；engines/atmosphere 的 field/particles 渲染器；config 中 schema/defaults/presets；docs/config 三份可导入默认 JSON；Playwright 配置与 e2e/helpers/unit tests；ESLint/TypeScript/Next 配置及依赖 lock；measurement/background 诊断脚本；浏览器规范、治理记录与本次报告/证据。原素材和243份派生未重建、未改变。

## 5. Asset Verification
81 个原文件 SHA-256 不变；12 项原素材测试通过；原78牌映射保留。既有背景与卡背/Star 均来自已有资源，不使用新 AI 图或下载替代。无新音频或字体文件。58 张低清牌面与81项具体权利未知继续登记；仍仅允许本地开发/设计验证，公开发布被阻止。

## 6. Architecture Decisions
Next.js App Router + React + TypeScript，CSS变量，不引入 Three.js/R3F/Motion。连续噪声细丝和自然雾场需要像素场渲染，因此采用小型 raw WebGL1 shader；其余按职责使用 Canvas2D 与 SVG，避免大型3D运行时。依赖实际版本见 dependencies.txt；TypeScript选择与当前 lint 工具 peer 范围兼容的6.x，而未强行安装不兼容组合。

OriginalBackground、DepthLayer、FieldRenderer（暗物质/星云独立 uniforms）、ParticleRenderer（星点/金尘独立预算）、SacredGeometry、Lighting、Parallax、Vignette 分离。控制面板不包含渲染实现。AtmosphereEngine 管理单个 rAF、时间相位、尺寸、指针与可见性；所有参数通过共享 config 传递。

渲染上限接近60帧，避免120Hz屏幕无必要地双倍绘制。场景宽度<600时粒子约38%，<900约65%；Reduced Motion 取消移动粒子/视差并静止相位。金尘 Canvas DPR≤1.5（窄屏≤1.25）；雾场独立限制到≤720×500像素，不把这个低分辨率雾场称为原图高清。WebGL unavailable/context lost → 低分辨率 Canvas 场；context restored → 重新构建 shader。两类 Canvas 都不可用 → 原背景、CSS光照、SVG保底。暂停时修改 fallback 参数仍可实时重绘。

卸载时取消帧、断开 ResizeObserver、移除 pointer/visibility/media/context listeners、释放 buffers/program/shaders 与 Canvas 引用。重复页面往返检查无残留排队 rAF；这不等于长期 heap leak 审计。

## 7. Visual Evidence
全部来自真实运行网站，未用 AI 设计图或静态截图冒充动态效果。

- gothic/astral/golden-1440.png：三种1440×900桌面 viewport 原始截图。
- gothic/astral/golden-390.png：三种390×844手机 CSS viewport 原始截图。
- 各自 .json：实际 viewport、PNG尺寸、实时配置和诊断。
- clean-background/clean-card-1440/390.png：隐藏面板的背景/卡背关系截图；退出入口仍保留。
- content-{1920,1440,1280,768,390}.png：各尺寸候选正文可读性。
- canvas-fallback.png、fallback/context/reduced-motion/touch/lifecycle JSON：降级与行为证据。
- atmosphere-live-demo.webm：Playwright 从实际1280×900页面录制，包含预设切换、暗物质调参、Clean、卡背、暂停/继续。不是拼接图片或生成动画；上下文关闭后才保存完整视频。

输出中的 comparison.jpg 是带标签的真实截图缩略联系表；所有原始 PNG 仍保留，不以缩略联系表尺寸冒充 viewport。

## 8. Desktop Results
1920×1080、1440×900、1280×720 三种要求尺寸检查通过，无横向溢出。真实浏览器视觉检查发现过短高度 Content Preview 与说明重叠，已改为独立正文区；复查截图不再重叠。原图纹理、白金卡背、细线几何、蓝色雾场和暗金预设均可辨识。控制器可折叠，当前 draft 状态清楚；未选择最终背景。

## 9. Mobile Results
768×1024与390×844通过布局检查；手机控制面板默认关闭，可随时打开。工具栏避免断词/遮住卡面，牌面保持原比例，内容纵向滚动。额外 Chromium isMobile/hasTouch/DPR2 测试能切换预设与查看真实 Star；不是物理手机测试。没有真实手机 GPU、耗电、热降频或长期内存测量。

## 10. Test Results
| 检查 | 状态 |
|---|---|
| M0.1 基础设施/审计五尺寸 | Passed，含于下列E2E |
| 原素材/派生/许可治理测试 | 12 Passed |
| 配置验证/序列化/独立默认值/粒子预算 | 4 Passed |
| 完整E2E | 20 Passed（42.0s，本机该次运行） |
| lint / TypeScript typecheck / production build | Passed |
| 三预设与配置、导入拒绝/保存恢复/导出/复制/重置 | Passed |
| 五尺寸lab、touch模拟、Clean键盘退出 | Passed |
| manual pause / reduced motion / width+DPR预算 | Passed |
| WebGL unavailable / context lost+restored / no Canvas | Passed |
| pause下fallback参数更新 | Passed |
| controlled Page Visibility stop/resume | Passed，仅受控输入 |
| 原生后台页/最小化后的document.hidden | 未验证成功，不能记为Passed |
| 真机手机、GPU timers、长期heap、全量屏幕阅读器审计 | Not measured / not run |

所有输出位于 docs/evidence，失败的原生 visibility 观测也保留，未删除以制造全部通过的表象。早期M0.1失败报告保留为历史并标明已由独立恢复报告取代。未运行尚未实施的占卜/AI业务测试。

## 11. Performance Results
下表为静置后每条件3个实际诊断样本的中位数；预设选择先断言成功。macOS arm64；本地 Next dev 页面；Chromium159。FPS/帧时是 rAF 上实际绘制节奏，不是 GPU timer 或物理显示呈现时延。模拟手机只改变CSS viewport/DPR，不能当作真机数据。

| 环境 | CSS viewport | 预设 | FPS 中位数 | ms/绘制帧 | 活动粒子 |
|---|---|---|---:|---:|---:|
| Headless Chromium | 1440×900 | gothic | 42.0 | 23.81 | 160 |
| Headless Chromium | 1440×900 | astral | 42.9 | 23.33 | 290 |
| Headless Chromium | 1440×900 | golden | 42.0 | 23.81 | 160 |
| Headless Chromium | 390×844 | gothic | 60.0 | 16.67 | 61 |
| Headless Chromium | 390×844 | astral | 60.0 | 16.67 | 110 |
| Headless Chromium | 390×844 | golden | 60.0 | 16.67 | 61 |
| Headed Chromium | 1440×900 | gothic | 60.0 | 16.67 | 160 |
| Headed Chromium | 1440×900 | astral | 59.7 | 16.75 | 290 |
| Headed Chromium | 1440×900 | golden | 59.4 | 16.84 | 160 |
| Headed Chromium | 390×844 | gothic | 60.0 | 16.67 | 61 |
| Headed Chromium | 390×844 | astral | 60.0 | 16.67 | 110 |
| Headed Chromium | 390×844 | golden | 59.4 | 16.84 | 61 |

这些数据明确区分 headless 和有界面浏览器；headless 桌面未达到60目标，没有标为达标。DPR实际1（桌面）/2（模拟手机），粒子渲染DPR1/1.25；雾场另有分辨率预算。GPU耗时/实际GPU负荷、物理手机、持续内存泄漏、Web Vitals 未可靠测量，未冒充结果。完整原始样本见 performance.json。

## 12. Known Issues
原生后台验证限制：自动化有界面页切换及窗口最小化后，document.hidden 仍为false，无法凭该通道证明真实后台状态；两次原始JSON保留。实现使用标准 visibilitychange，在受控 Page Visibility 输入下已验证清帧与恢复；手动暂停和Reduced Motion也通过。没有把受控测试冒充原生后台测量。

Canvas fallback 是较低频、较低精度的雾场保底，视觉不等同于 WebGL；headless桌面约42FPS，最终设备表现仍需后续真机验证。参数极值/最大粒子数没有穷尽性能测试。卡背本来是亮色，与深色背景的材质融合仍待M1.3；本轮不擅自改图。系统字体只作内容 specimen，正式Gothic字体系待M1.2。

## 13. Risks
原素材清晰度和具体授权限制不变；未知权利阻止公开发布。当前样本不是所有设备的性能保证；重复navigation清理不是严格heap泄漏证明。最终颜色、雾场强度、纹理可见度、几何亮度和粒子密度需要Owner实际调节后定向。

## 14. Owner Decisions
请在真实Lab比较三个候选，调整后 Save locally 或 Export JSON，决定原纹理明暗、暗物质密度/颜色、星云亮度、金尘数量、几何规模/亮度及视差强度。没有自动指定任何方案为最终产品背景。Owner此轮应审阅M1.1；后续M1.2–M8未获授权，不会自动开始。

## 15. Handoff / Stop
本地预览服务保持运行（交付前HTTP200核验）：http://127.0.0.1:4317/design-lab 。审计仍在 /audit.html。

重新启动：`cd /Users/mingyi/Projects/tarot && npm run dev`。
安装/测试：`npm ci`；首次浏览器安装 `PLAYWRIGHT_BROWSERS_PATH=.local/browsers npx playwright install chromium`；素材Python环境沿用requirements.txt。复跑：`npm test`、`npm run test:config`、`npm run test:e2e`、`npm run lint`、`npm run typecheck`、`npm run build`。`npm run measure:lab`需要服务运行与可用的macOS图形会话，会记录真实页面。

配置源码：src/config/atmosphere.defaults.ts、visual-presets.ts。三份可直接导入的默认JSON：docs/config/gothic-v1.json、astral-v1.json、golden-v1.json。Git commit hash见最终交付消息及git log -1。现在停止在M1.1，等待Owner操作与视觉审批。
