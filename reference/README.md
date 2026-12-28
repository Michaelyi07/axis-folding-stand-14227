# 离线启动与操作
复制整个 reference 到空目录。使用 Node.js 22，在该目录执行 node serve.mjs，用 Chromium 打开打印出的回环地址。Ctrl+C 停止。也可直接打开 index.html。无需构建、安装依赖、账户、外网或密钥。页面只加载同目录 style.css 与 app.js，服务限定本机及文件白名单。

默认 30°。拖动视窗或聚焦后用方向键转动，Reset view 只复位相机。Front / Right / Top 切换三视图，Axis centers 隐藏或显示轴线中点。投影中心相距小于半个像素时会合并为 A/B。输入十进制角度后按 Enter 或 Apply，范围 0…60°，四舍五入到 0.1°；滑杆与三档按钮同步。Reach 为水平伸出，Rise 为相对转轴的升高。模型采用三角面和逐像素深度缓冲，不依赖 WebGL。概念模型使用理想调平和相交合并的关节几何，未仿真内部传动或载荷。

## 复验
人工复核使用 1280×840、100% 缩放、DPR 1，按上级 rubric 执行。可选自动复测需完整题包、Python 3.13、Playwright、Pillow、NumPy 和 Chromium headless shell。在题包根运行 python -B qa/verify.py 新的空路径名 浏览器可执行文件绝对路径（含空格时加引号）。第一个参数须为尚不存在的目录，复测将新建临时浏览器资料目录、干净成品副本、截图及 test.json。验收仅取退出码 0 且所有 checks.pass 为真。负控成功代表错值被拒。脚本仅拦截页面外联，不模拟物理断网。
