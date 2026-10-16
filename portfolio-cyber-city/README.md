# GEN-02 · 赛博作品集

向 [samsy.ninja](https://samsy.ninja/)（Samsy GEN-02 沉浸式作品集）致敬的精简本地 demo：

- 霓虹赛博城市（Instanced 楼宇 + 辉光条带）
- **第三人称**角色 + 广场漫游「访客」NPC（对齐原站多人同屏感）
- **GSAP**：进入动效、侧栏切换、顶栏分区飞掠
- **POI 街区**：Plaza 大屏 / Works Alley / About Node
- 广场中央 **动态大屏**（扫描线 + LIVE REEL 色带，切换时 glitch）
- Unreal Bloom 后期

不含原站的 Vue / TSL / WebGPU / 真实多人同步，便于在本 monorepo 里学习与改稿。

## 运行

```bash
cd portfolio-cyber-city
npm install
npm run dev
```

浏览器打开终端中的 `http://localhost:5173/`，点击 **进入城市**。

## 操作

| 按键 | 作用 |
| --- | --- |
| WASD | 第三人称移动 |
| 鼠标 | 环顾（指针锁定） |
| E / ← → | 靠近大屏时切换作品 |
| 顶栏 | 飞掠至 Explore / Works / About POI 并打开面板 |
