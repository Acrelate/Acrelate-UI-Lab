# Three.js 实验合集

本目录用于存放多个独立的 Three.js 小项目，每个子文件夹自带 `package.json`，互不影响。

### 游戏

| 子项目 | 说明 |
| --- | --- |
| [game-plane-rings](./game-plane-rings/) | 第三人称穿环飞行，程序化小飞机 |
| [game-spaceship-shooter](./game-spaceship-shooter/) | 俯视角太空射击、躲陨石 |

### 建模 / 展示

| 子项目 | 说明 |
| --- | --- |
| [model-train-showcase](./model-train-showcase/) | 蒸汽机车 + 车厢，沿曲线轨道行驶 |
| [model-anime-chibi](./model-anime-chibi/) | Q 版动漫比例 + `MeshToonMaterial` |
| [gltf-viewer](./gltf-viewer/) | 加载真实 glTF（可换飞机、火车、角色模型） |

### 应用 & 技术 demo

| 子项目 | 方向 | 参考 [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples) |
| --- | --- | --- |
| [interactive-home-homelink](./interactive-home-homelink/) | 交互式 3D 智能家居 | 程序化几何、射线拾取、`RoomEnvironment` |
| [particle-waves](./particle-waves/) | 粒子波浪场 | [`webgl_points_waves`](https://threejs.org/examples/#webgl_points_waves) |
| [postprocessing-bloom](./postprocessing-bloom/) | 后期辉光 | [`webgl_postprocessing_unreal_bloom`](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom) |
| [portfolio-cyber-city](./portfolio-cyber-city/) | 赛博城市沉浸式作品集（致敬 samsy.ninja） | 第三人称、GSAP、POI 飞掠、动态大屏 + Bloom |

程序化模型适合快速原型；上线产品建议在 [Sketchfab](https://sketchfab.com/) / Blender 导出 glTF，放进 `gltf-viewer` 或对应游戏的 `public/`。

## 还可扩展的方向（官方示例索引）

- **物理**：[`webgl_physics_rapier`](https://threejs.org/examples/#webgl_physics_rapier) — 刚体、碰撞
- **WebGPU**：[`webgpu_compute_particles`](https://threejs.org/examples/?q=webgpu#webgpu_compute_particles) — 新一代渲染管线
- **VR/XR**：[`webxr_vr_ballshooter`](https://threejs.org/examples/#webxr_vr_ballshooter)
- **体素 / 地形**：[`webgl_geometry_terrain`](https://threejs.org/examples/#webgl_geometry_terrain)
- **CSS 混合 UI**：[`css3d_periodictable`](https://threejs.org/examples/#css3d_periodictable) — 3D 与 DOM 叠加

在线浏览全部示例：<https://threejs.org/examples/>

## 本地开发预览

```bash
cd <子文件夹名>
npm install
npm run dev
```

浏览器打开终端里的 `http://localhost:5173/`。

## 与个人博客（主站）的关系

- **主入口**：[`LinJJ12.github.io`](https://linjj12.github.io/)（仓库 `LinJJ12/LinJJ12.github.io`，本地路径 `E:\programs\1\LinJJ`）
- **对外展示**：仅 **云栖小筑**（`interactive-home-homelink`）发布到 Pages
- **线上地址**：`https://linjj12.github.io/threejs/interactive-home-homelink/`
- 博客 **关于** 页链到上述路径（同域，不经过 `/en/` 等多语言前缀）
- 其余子文件夹仅供本地练习，不参与 Pages 构建

## 部署到 GitHub Pages（github.io）

| 线上路径 | 内容 |
| --- | --- |
| `/` | 自动跳转到云栖小筑 |
| `/interactive-home-homelink/` | 云栖小筑 · 交互式 3D 家居 |

### 一次性配置（GitHub 网页上）

1. 把本仓库 push 到 GitHub（仓库名例如 `threejs`）。
2. 打开仓库 **Settings → Pages**。
3. **Build and deployment → Source** 选 **GitHub Actions**（不要选 “Deploy from branch”）。
4. 向 `main`（或 `master`）推送代码；Actions 里 **Deploy GitHub Pages** 跑绿即可访问。

工作流文件： [`.github/workflows/deploy-github-pages.yml`](./.github/workflows/deploy-github-pages.yml)  
子项目 Vite 已设 `base: './'`，资源用相对路径，适合挂在子目录。

### 本地模拟线上结构

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\build-pages-site.ps1
npx serve site
```

打开 `http://localhost:3000/`，链接路径与 GitHub Pages 一致。

### 若要再对外发布其它 demo

在 `scripts/build-pages-site.sh`（及 `.ps1`）里加入构建目录，并更新 `pages/index.html`。
