### 问题

#### 一、canvas清晰度问题

- 容器对齐

canvas的css像素宽度和内部绘制逻辑宽度，差了一个DPR
- 坐标对齐

canvas容器对齐后，坐标系也要和css显示像素对齐，都以视觉为标准，通过ctx.scale(DPR)对齐
- 边界问题

getBoundingClientRect获取的是浮点数，而clientX永远是整数，指针事件最终是“设备像素级输入”

#### 二、帧率误差

- 不同屏幕的 requestAnimationFrame (rAF) 不一样
- requestAnimationFrame (rAF)存在系统负载、掉帧等影响，不一定是固定的帧率，多出来的时间需要手动累加
- requestAnimationFrame (rAF)被系统限制（省电模式），掉帧（帧间隔）多出来的累加时间会很大，需要手动限制最大值，否则会出现瞬移

