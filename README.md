# 桌面校样支架 · 三维工程复刻 · 中等 · 1.2
一道 Visual Coding 参考设计复刻题。发给作答者时只给 brief 与 inputs 两个目录。两者无答案依赖。

1. brief/README.md 为使用场景与 R 编号需求。
2. inputs 含front、side、top 三张正交 SVG，fold.svg 折叠图、sheet.svg 尺寸总图、dimensions.md 和 axes.json。
3. reference 为完整成品，先读 reference/README.md。可直接在 Chromium 打开 reference/index.html。
4. rubric/README.md 列出二元条件，evidence/report.md 逐项给出本机运行依据。qa/verify.py 为可选复验程序。来源与授权范围见 RIGHTS.md。

## 选题边界
本题从双耳座尺寸和轴心约束生成实体网格，通过深度缓冲、两种投影和滑杆联动验证姿态。不同于静态三视图描画或预渲染帧切换，任意合法角度都须重算投影。

## 快速复现与验收
在空目录取回本仓库，进入 reference 执行 node serve.mjs，用 Chromium 打开终端打印的本机地址。无需下载安装项目依赖、数据库、账户或外部服务。也可离线直接打开 reference/index.html。

R1 对照 inputs/sheet.svg 查看底座、双耳座、支臂与水平托板。R2 拖动旋转，Front、Right、Top 查看同一三维网格的正交投影，Axis centers 开关标记，Reset view 恢复透视。R3 在输入框填 30 并按 Enter，臂长 100 mm，实体销点升高 50.00 mm；93° 限至 60°，负数归零，非数字保留旧姿态。R4 以 1280×840 视口、640×480 图窗比对三视图，30° 轴心标记偏差最大 0.070 px，正视实体端面偏差小于 0.11 px。检验包含 37.4° 非预置值和 4° 近轴显示，错误目标 52 mm 已被拒。

![默认视图](evidence/preview.png)

程序入口为 reference/index.html，交互实现见 reference/app.js，样式见 reference/style.css。运行时仅需 Node.js 22 内置模块与浏览器。复测命令和依赖见 reference/README.md 与 evidence/run.txt。可选包校验使用 pytest，真实交互由 qa/verify.py 独立执行。交付版重新复制到干净目录，确认运行文件哈希一致，页面只取回根页、样式和脚本，控制台无异常，29 项检查通过。复跑和首轮同版记录彼此独立，帧调度耗时可能略有差异。
