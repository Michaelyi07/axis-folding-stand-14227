# 桌面校样支架 · 三维工程复刻 · 中等 · 来源与授权清单
|路径|制作和来源|
|---|---|
|brief、README、rubric、本文|OpenAI Codex 依据本题场景新写。使用场景是模拟需求，不主张真人委托、从业资质或专家署名。|
|inputs|Codex 先独立制定front、side、top 三张正交 SVG，fold.svg 折叠图、sheet.svg 尺寸总图、dimensions.md 和 axes.json。由文本、坐标与合成数据生成，未取自成品截图。生成记录见 evidence/design.json。|
|reference/index.html、style.css、app.js、serve.mjs、README.md|本题原创界面、算法和运行说明。原生浏览器 API 和 Node 内置模块，无外部代码包。系统字体仅按名称调用，不分发字体文件。|
|qa/verify.py、evidence/trial.mjs|本题自编复测和参数小样。测试环境工具仅调用，不附其代码、浏览器或安装包。|
|evidence 下其他文件|本题自有页面与 SVG 的 Chromium 截图、像素叠合和差分、运行数据和分析。未引入第三方图库、客户生产数据、隐私或凭证。|
|tests、evidence/run.txt、校验清单|围绕本题新编的校验代码、实测日志及文件指纹。运行依赖仅在测试环境使用，不随包分发。|

## 交付授权
交付方确认，本题原创素材和代码授权客户用于 AI 模型训练、评测及改写加工。授权范围涵盖本题原创文档、设计母稿、合成数据、参考实现和验证材料。外部运行工具和系统字体不在授权范围内，按其各自许可使用。

本题由 AI 前端开发代理以真实应用场景为设计目标独立制作，采用模拟需求和合成数据。未使用真人委托、从业身份或专家背书作为来源。
