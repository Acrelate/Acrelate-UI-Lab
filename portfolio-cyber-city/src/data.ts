export type WorkItem = {
  id: string;
  title: string;
  tag: string;
  summary: string;
  stack: string[];
  accent: string;
};

export const works: WorkItem[] = [
  {
    id: "homelink",
    title: "云栖小筑",
    tag: "INTERACTIVE · 3D",
    summary: "交互式 3D 智能家居：射线拾取、RoomEnvironment、程序化户型。",
    stack: ["React", "Three.js", "Vite"],
    accent: "#4a7c62",
  },
  {
    id: "bloom",
    title: "Unreal Bloom",
    tag: "POST FX",
    summary: "后期辉光管线：Emissive 材质 + UnrealBloomPass 可调强度。",
    stack: ["Three.js", "EffectComposer"],
    accent: "#6688ff",
  },
  {
    id: "waves",
    title: "粒子波浪",
    tag: "PARTICLES",
    summary: "大量顶点正弦位移，借鉴 webgl_points_waves 的律动场。",
    stack: ["Three.js", "BufferGeometry"],
    accent: "#00d4aa",
  },
  {
    id: "train",
    title: "蒸汽机车",
    tag: "PROCEDURAL",
    summary: "程序化机车与车厢，沿 CatmullRom 曲线轨道行驶。",
    stack: ["Three.js", "Curves"],
    accent: "#c45c26",
  },
  {
    id: "shooter",
    title: "太空射击",
    tag: "GAME",
    summary: "俯视角躲陨石、射击，轻量 arcade 循环与碰撞检测。",
    stack: ["Three.js", "Arcade"],
    accent: "#ff3366",
  },
];

export const aboutCopy = {
  title: "About",
  body: "这是一个向 Samuel Honigstein（Samsy）GEN-02 作品集致敬的本地 demo：赛博朋克氛围、可探索空间、中央数字大屏。完整版含 Vue、TSL/WebGPU 与多人同步；此处用 WebGL + 程序化城市做可运行的精简版。",
};

export type PoiDef = {
  id: string;
  label: string;
  panel: "explore" | "works" | "about";
  x: number;
  z: number;
  color: number;
  prompt: string;
};

/** 可 walk / 菜单飞掠到达的街区锚点（对齐原站 Explore / Works / About 分区） */
export const pois: PoiDef[] = [
  {
    id: "hub",
    label: "PLAZA · BILLBOARD",
    panel: "explore",
    x: 0,
    z: 10,
    color: 0xff0033,
    prompt: "按 E 在大屏上切换作品",
  },
  {
    id: "works",
    label: "WORKS · ALLEY",
    panel: "works",
    x: 26,
    z: 14,
    color: 0x00e5ff,
    prompt: "作品廊道 · 靠近中央大屏可 E 切换",
  },
  {
    id: "about",
    label: "ABOUT · NODE",
    panel: "about",
    x: -26,
    z: 10,
    color: 0xff00aa,
    prompt: "关于节点 · 顶栏 About 可快速飞来",
  },
];
