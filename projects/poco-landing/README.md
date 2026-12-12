# Poco Landing

> 与 [Poco HTML 线上演示](https://poco-html.netlify.app/) 同一套模板，固定在上游提交 `4394cbe038f49ff5f544e00dd0539db8565f48ce`。

页面、样式、脚本、图片和字体都来自 [templatecookie/poco-html](https://github.com/templatecookie/poco-html/commit/4394cbe038f49ff5f544e00dd0539db8565f48ce)。该提交以 MIT 发布，版权归 templatecookie.com（2023），全文见 [LICENSE](./LICENSE)。随模板带入的 Bootstrap、jQuery、Slick、AOS、Magnific Popup、Font Awesome 和 Gilroy 见 [THIRD_PARTY_NOTICES.txt](./THIRD_PARTY_NOTICES.txt)。

联系页先加载 AOS，再执行 main.js。用相同中心点和缩放级别的 Google Maps 嵌入页代替带上游密钥的脚本。Gilroy 未附独立再分发凭据，需维护者补证。

预览从 `index.html` 进入。站内导航会打开同一套多页：服务、关于、作品、博客和联系。构建只是把这些静态文件复制到 `dist/`，不改标记和样式。

```bash
npm ci
npm run build
```
