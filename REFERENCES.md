# 参考仓库与本地 demo 对照

本 monorepo 不替代上游完整项目；**像素级 / 功能级一致请 clone 原仓库**。下表说明「学什么」以及「本地从哪进」。

| 参考 | 上游 | 本地 demo | 关系 |
| --- | --- | --- | --- |
| Bruno Simon Folio | [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) MIT | [portfolio-folio-style](./portfolio-folio-style/) | Game + Ticker + 载具 + 互动点；无 WebGPU/Rapier/资产 |
| Awwwards Adidas | [Ali-Sanati/awwwards-adidas](https://github.com/Ali-Sanati/awwwards-adidas) | [scroll-product-hero](./scroll-product-hero/) | ScrollTrigger scrub + 产品 3D；纯 Three.js（上游为 R3F+Next） |
| Yoichi Kobayashi sketches | [ykob/sketch-threejs](https://github.com/ykob/sketch-threejs) MIT | [sketch-flow-field](./sketch-flow-field/) | 单 sketch 粒子流场；[新实验站](https://ykob.github.io/threejs-experiments/) |
| 站点合集 | [ezshine/AwesomeSites](https://github.com/ezshine/AwesomeSites) | 本文件 + 根 [README](./README.md) | 策展索引；本地实现精选条目 |
| 产品级家居 | — | [interactive-home-homelink](./interactive-home-homelink/) | 本仓库展示标杆 |

## 上游完整体验（推荐本地 clone）

```bash
# Folio 2025
git clone https://github.com/brunosimon/folio-2025.git && cd folio-2025
cp .env.example .env && npm install --force && npm run dev

# Awwwards Adidas（需 Node 15+，模型见 README Google Drive）
git clone https://github.com/Ali-Sanati/awwwards-adidas.git && cd awwwards-adidas
npm install && npm run dev
```

## 下一步可扩展（按参考栈）

- **folio-2025**：在本仓库引入 Rapier + 压缩 glb 管线（见上游 `npm run compress`）
- **awwwards-adidas**：在 `scroll-product-hero` 接入 `public/models` 与 Framer 式段落转场
- **sketch-threejs**：按 [threejs-experiments](https://ykob.github.io/threejs-experiments/) 逐条增加 `sketch-*` 子目录
- **AwesomeSites**：为每个本地 demo 增加「对标站点 URL」字段，生成静态索引页
