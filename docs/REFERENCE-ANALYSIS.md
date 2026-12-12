# 界面与交互设计参考

以下案例用于讨论作品展示方式。实际引入的代码、素材和上游版本见[作品来源](../REFERENCES.md)。

## 浏览和发现

| 参考 | 观察重点 | 在 Showcase 中的检查方法 |
| --- | --- | --- |
| [Unseen Studio](https://unseen.co/projects/) | 封面、标题和项目之间的视觉层级 | 在宽屏和手机上检查封面裁切、标题换行，以及详情与预览入口的区分 |
| [Communication Arts 的 Active Theory 案例](https://www.commarts.com/webpicks/active-theory-2) | 作品背景与实际体验的衔接 | 检查访客能否从详情页找到作者、源码和独立体验入口 |
| [RESN](https://resn.co.nz/) | 叙事、转场和交互反馈 | 在键盘操作和减少动态效果模式下检查导航与焦点是否清晰 |
| [Immersive Garden](https://immersive-g.com/) | 画面节奏与滚动叙事 | 检查手机首屏的内容顺序，避免动画遮挡导航或正文 |

## 交互与性能

- [Background Paths Hero](../projects/background-paths-hero/) 展示 SVG 路径与标题动画。检查重复播放、主题切换和缩小视口后的文字布局。具体代码来源见[组件声明](../projects/background-paths-hero/THIRD_PARTY_NOTICES.txt)。
- [Synesthesia](https://miaai-lab.github.io/Claude-Fable-5.1-Beautiful-HTML/) 可用于观察指针、颜色和声音反馈。检查用户能否主动开始或停止高负载效果，以及禁用声音后的操作体验。
- [Active Theory](https://activetheory.net/) 和 [DappaSol 的沉浸式网页案例](https://dappasol.com/guides/immersive-website-examples/) 可用于研究实时图形与加载顺序。目录使用静态封面，在预览页检查首次载入、失败反馈和独立打开入口。

外部链接只说明参考方向。引用具体实现前，核对原始来源与[授权范围](./LICENSE-GUIDE.md)。
