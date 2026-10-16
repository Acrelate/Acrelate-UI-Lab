# Portfolio · Folio 风格练习场

学习向精简项目，**架构与交互模式**参考 Bruno Simon 开源 [folio-2025](https://github.com/brunosimon/folio-2025)（MIT）。  
**不是** [bruno-simon.com](https://bruno-simon.com) 的 1:1 复刻——上游使用 WebGPU、Rapier 载具、大量 KTX/GLB 资产与分模块 World。

## 本仓库实现了什么

| folio-2025 概念 | 本练习场 |
| --- | --- |
| `Game` 单例 + 分阶段更新 | `Game.ts` + `Ticker.ts`（步 1 / 7 / 9 / 998） |
| 载具漫游 + 跟拍 | `PlayerVehicle` + `camera-controls` |
| `InteractivePoints` | 彩色环 + **E** 打开侧栏文案 |
| Intro / 进度 | GSAP 进度条 + 进入按钮 |
| 后期 | Bloom + `OutputPass` |

## 完整 folio 怎么跑

```bash
git clone https://github.com/brunosimon/folio-2025.git
cd folio-2025
cp .env.example .env
npm install --force
npm run dev
# 默认 http://localhost:1234
```

## 本练习场

```bash
cd portfolio-folio-style
npm install
npm run dev
```

WASD 驾驶，靠近圆环按 **E** 阅读说明。

## 许可

本目录代码可自由修改。学习 folio-2025 源码时请保留其 MIT 版权声明；勿将 Bruno 的 `static/` 模型直接商用复制进本仓库（体积与版权需自行确认）。
