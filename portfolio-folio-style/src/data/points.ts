export type PortfolioPoint = {
  id: string;
  title: string;
  body: string;
  position: [number, number, number];
  color: number;
};

export const portfolioPoints: PortfolioPoint[] = [
  {
    id: "home",
    title: "云栖小筑",
    body: "本 monorepo 里唯一产品级 demo：交互式 3D 智能家居（RoomEnvironment + 全屏 UI）。",
    position: [-10, 0, -4],
    color: 0x49796b,
  },
  {
    id: "folio",
    title: "Folio 2025",
    body: "Bruno Simon 开源作品集：Rapier 载具、WebGPU 渲染、分阶段 Ticker。完整体验请 clone 上游仓库本地跑。",
    position: [14, 0, -6],
    color: 0xff6b4a,
  },
  {
    id: "three",
    title: "Three.js 实验",
    body: "particle-waves / bloom 等对齐官方 examples；程序化模型适合原型，上线请换 glTF。",
    position: [-12, 0, 8],
    color: 0x4a90ff,
  },
  {
    id: "about",
    title: "关于本练习场",
    body: "这是 folio-2025 架构的缩小复刻：Game + Ticker 步进 + camera-controls 跟车，不含物理与压缩资产管线。",
    position: [6, 0, 14],
    color: 0xc084fc,
  },
];
