# 是非验收表
标准环境见 reference/README.md。各行满足全部条件记“是”，任一不符记“否”。无法验证的行不得推定通过。独立评分时只对照题面与输入，以下证据编号用于检查随附参考成品。

|分类|要求|操作及判为“是”的条件|核验键|
|---|---|---|---|
|视觉|R1|核对底板、双耳、贯穿销、橙色支臂、末端横轴与水平托板齐全。30° 关闭标记，三个投影与输入的轮廓交并比各 ≥0.98，外包框各边偏差 ≤2 px。|frontShape sideShape topShape|
|视觉|R2|标记可关，重新开启后每幅投影 A、B 均在指定轴心。侧视 4° 仍保留两个标记，查看正面异色销点，未被标记代替。|frontCenters sideCenters topCenters pins near|
|功能|R2|拖动与键盘均改变透视，Reset view 恢复初始视角，切换和复位均保持所选角度。|drag key reset preserve|
|功能|R3|三个预置、滑杆、Apply、Enter 均能改姿态和读数。键盘 Home、右、End 分别为 0、0.1、60。|preset0 preset1 preset2 range apply input5|
|功能|R3|从 37.4° 先后输入空串、abc、1e309，均有提示且读数和实体姿态保持。|input6 input7 input8|
|功能|R4|空目录运行无异常及外联，390 px 视口无横向溢出。|runtime mobile|
|定量|R1/R2|标准图窗 640×480，按 axes.json 比对两轴中心，三视图标记及正视实体端面中心分别相差 ≤2 px（欧氏距离）。|frontCenters sideCenters topCenters pins|
|定量|R3/R4|0°、30°、60°、37.4° 的升高与伸出分别符合 100sinθ 和 100cosθ，允许误差各 0.1 mm；30° 升高 50±0.1 mm。错误预期 52 mm 必须被拒。|input0 input1 input2 input5 wrong_target|
|定量|R3|93° 钳制到 60°，−8° 钳制到 0°，同步显示限制提示，实体销点随之到达上、下限。|input3 input4|
