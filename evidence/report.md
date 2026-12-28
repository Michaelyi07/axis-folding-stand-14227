# 复测记录 · 桌面校样支架 · 三维工程复刻 · 中等
2026-12-28T17:16:45.557416+08:00 · Node v22.23.1 · 161.0.8219.4 Chromium。空目录仅复制 reference，使用新的浏览器资料目录。逐文件 SHA-256 见 test.json 的 clean。页面请求 /, /style.css, /app.js，无外部请求或控制台异常。运行证据只覆盖本机浏览器。

front、side、top 三组中，裸文件为关闭标记的截图，-axes 为带标记画面，-full 为整页。input- 为独立 SVG，mask- 来自实体渲染层的透明度（2×2 子像素至少半覆盖）；overlay- 是画面与母稿等权叠合，diff- 保留背景点阵、金属明暗、刻线及材质差。正视轮廓边缘受矢量描边抗锯齿和曲面剖分影响。测轮廓用交并比及 [左,上,右开,下开] 包络，不用轴心标记填形。对比中心标记后另关标记量正面销孔。

angle-0 至 angle-8 对应 input0 至 input8。每张图分别识别左右异色实心销点，取像素质心，用横纵差各除以 3 得 pinReach、pinRise，与独立三角公式和界面读数核对。0°、30°、60° 以外用 37.4° 验证连续变化。未做加工精度或结构力学认证。

|要求|核验键|结果|实测|
|---|---|---|---|
|R1|frontShape|是|{"iou": 0.9930943580045274, "observed": [98, 148, 548, 418], "expected": [98, 148, 548, 418]}|
|R1|sideShape|是|{"iou": 1.0, "observed": [203, 148, 437, 418], "expected": [203, 148, 437, 418]}|
|R1|topShape|是|{"iou": 1.0, "observed": [98, 123, 548, 357], "expected": [98, 123, 548, 357]}|
|R2|frontCenters|是|{"A": [170.0, 346.0], "B": [429.738, 196.0], "max_error_px": 0.06962099999998372}|
|R2|sideCenters|是|{"A": [320.0, 346.0], "B": [320.0, 196.0], "max_error_px": 0.0}|
|R2|topCenters|是|{"A": [170.0, 240.0], "B": [429.738, 240.0], "max_error_px": 0.06962099999998372}|
|R2|pins|是|[[170.0, 346.0], [429.707, 196.0]]|
|R2|near|是|[[320.0, 346.0], [320.0, 325.074]]|
|R2|drag|是|"Orbit · 121° / 8°"|
|R2|key|是|"Orbit · 28° / 24°"|
|R2|reset|是|[30.0, 86.6, 50.0]|
|R2|preserve|是|[60.0, 50.0, 86.6]|
|R3|preset0|是|[0.0, 100.0, 0.0]|
|R3|preset1|是|[30.0, 86.6, 50.0]|
|R3|preset2|是|[60.0, 50.0, 86.6]|
|R3|range|是|[[0.0, 100.0, 0.0], [0.1, 100.0, 0.17], [60.0, 50.0, 86.6]]|
|R3|apply|是|[30.0, 86.6, 50.0]|
|R3|input5|是|{"input": 37.4, "angle": 37.4, "rise": 60.74, "reach": 79.44, "pinRise": 60.75142857142857, "pinReach": 79.45428571428572, "status": "Angle set to 37.4°"}|
|R3|input6|是|{"input": "", "angle": 37.4, "rise": 60.74, "reach": 79.44, "pinRise": 60.75142857142857, "pinReach": 79.45428571428572, "status": "Enter a number · Last angle restored"}|
|R3|input7|是|{"input": "abc", "angle": 37.4, "rise": 60.74, "reach": 79.44, "pinRise": 60.75142857142857, "pinReach": 79.45428571428572, "status": "Enter a number · Last angle restored"}|
|R3|input8|是|{"input": "1e309", "angle": 37.4, "rise": 60.74, "reach": 79.44, "pinRise": 60.75142857142857, "pinReach": 79.45428571428572, "status": "Enter a number · Last angle restored"}|
|R4|runtime|是|[]|
|R4|mobile|是|390|
|R1/R2|frontCenters|是|{"A": [170.0, 346.0], "B": [429.738, 196.0], "max_error_px": 0.06962099999998372}|
|R1/R2|sideCenters|是|{"A": [320.0, 346.0], "B": [320.0, 196.0], "max_error_px": 0.0}|
|R1/R2|topCenters|是|{"A": [170.0, 240.0], "B": [429.738, 240.0], "max_error_px": 0.06962099999998372}|
|R1/R2|pins|是|[[170.0, 346.0], [429.707, 196.0]]|
|R3/R4|input0|是|{"input": 0, "angle": 0.0, "rise": 0.0, "reach": 100.0, "pinRise": 0.0, "pinReach": 100.0, "status": "Angle set to 0°"}|
|R3/R4|input1|是|{"input": 30, "angle": 30.0, "rise": 50.0, "reach": 86.6, "pinRise": 50.0, "pinReach": 86.56896551724138, "status": "Angle set to 30°"}|
|R3/R4|input2|是|{"input": 60, "angle": 60.0, "rise": 86.6, "reach": 50.0, "pinRise": 86.56896551724138, "pinReach": 50.0, "status": "Angle set to 60°"}|
|R3/R4|input5|是|{"input": 37.4, "angle": 37.4, "rise": 60.74, "reach": 79.44, "pinRise": 60.75142857142857, "pinReach": 79.45428571428572, "status": "Angle set to 37.4°"}|
|R3/R4|wrong_target|是|{"wrong": 52, "pinRise": 50.0, "decision": "FAIL"}|
|R3|input3|是|{"input": 93, "angle": 60.0, "rise": 86.6, "reach": 50.0, "pinRise": 86.56896551724138, "pinReach": 50.0, "status": "Limit applied · 60°"}|
|R3|input4|是|{"input": -8, "angle": 0.0, "rise": 0.0, "reach": 100.0, "pinRise": 0.0, "pinReach": 100.0, "status": "Limit applied · 0°"}|
