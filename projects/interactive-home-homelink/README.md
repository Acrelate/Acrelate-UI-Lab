# 居心 · HOMELINK

> 位于仓库子目录 `interactive-home-homelink/`，与同级其他 Three.js 实验项目相互独立。

基于 [栖居 HABITAT 演示](https://fanhuayishiy.github.io/ai-demo/habitat-interactive-home/dist/) 的交互式 3D 家庭空间本地项目：三栏布局、程序化户型、22 路设备、智能隐墙与场景预设。

界面与交互逻辑参考开源演示 [fanhuayishiy/ai-demo](https://github.com/fanhuayishiy/ai-demo/tree/main/habitat-interactive-home)，在本仓库中独立命名为 **居心 / 云栖小筑**，便于二次开发与替换真实户型。

> **授权说明**：上游 `fanhuayishiy/ai-demo` 的具体许可证与素材授权范围尚在逐项核实中。在确认完成前，本项目保持 `draft` 状态，不视为可自由再分发的开源作品。

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址（默认 `http://localhost:5173`）。

```bash
npm run build    # 生产构建 → dist/
npm run preview  # 预览构建产物
npm test         # 设备状态与场景测试
```

## 功能概览

- **三维探索**：旋转、缩放、平移；立体 / 俯视；智能隐墙
- **设备控制**：每盏灯独立开关、亮度、色温；家电按类型控制
- **场景预设**：舒适归家、沉浸观影、一夜好眠、安心离家
- **环境**：日光 / 暮色 / 夜晚；状态保存在浏览器 localStorage

## 项目结构

| 路径 | 说明 |
| --- | --- |
| `src/App.tsx` | 布局、侧栏、设备面板、场景与弹窗 |
| `src/scene/HomeScene.tsx` | Three.js 渲染、拾取、相机 |
| `src/scene/house.ts` | 程序化户型与家具 |
| `src/data.ts` | 房间、设备与场景数据 |
| `src/styles.css` | 界面样式（暖木色 + 低饱和绿） |
| `public/floorplan.svg` | 示例户型图 |

## 说明

设备与功率均为**本地模拟**，不连接真实家电。需要 WebGL 的现代浏览器。
