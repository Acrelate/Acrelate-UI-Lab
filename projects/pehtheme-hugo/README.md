# Pehtheme Hugo

收录 [Fauzan My 的固定版本 28d1385](https://github.com/fauzanmy/pehtheme-hugo/commit/28d138580ffc749353ccd753ffe63b2ca11a0d10)，包括原主题、八篇文章、About、标签、分类和分页。执行 `npm ci`、`npm run build`，由 Hugo Extended 0.152.2 构建 exampleSite 至 dist。使用上游随附的 Tailwind CSS，无须重新生成样式。根 index.html 仅供项目校验。

- 将 baseURL 设为根路径并启用相对地址，修正首页分类链接。将原作者配置移至 params.author，使 Hugo 能读取作者信息。
- 作者头像和侧栏插图直接引用原演示站。头像没有单列来源，插图只存在于线上示例。两者需联网加载。保留上游菜单和搜索框的显示交互，搜索与订阅没有配套服务。
- 上游 README、theme.toml 与 exampleSite/package.json 均声明 MIT，theme.toml 明列作者 Fauzan My。[许可证](LICENSE) 保留上游版权行占位符。示例文章随主题发布，未发现单独授权条款。八张照片按上游列出的 [Unsplash 许可](https://unsplash.com/license) 使用。详见[图片来源和第三方声明](THIRD_PARTY_NOTICES.txt)。

## 上游说明

Pehtheme Hugo is an open-source Hugo theme inspired by [Material Design v3](https://m3.material.io/), lovingly crafted using Tailwind CSS.

![Preview Pehtheme Hugo](images/tn.png)

## Live Demo

Check out the live demo: [Pehtheme Hugo Live Demo](https://pehtheme-hugo.netlify.app/)

## Performance Testing

To assess the performance of your website using Pehtheme Hugo, utilize the PageSpeed Insights tool. Click the button below to run a PageSpeed Insights test:

[PageSpeed Insights Test](https://pagespeed.web.dev/analysis/https-pehtheme-hugo-netlify-app/7gv9zedw83?form_factor=mobile)

## Features

- Built with Tailwind CSS
- Featured posts displayed on the homepage (To showcase featured posts on the homepage, the Hugo theme uses `feature` tags data)
- Horizontal menus, content tags list
- No JavaScript dependencies
- Vanilla JS toggle button
- Two-column blog layout
- Sidebar with a list of recent posts
- Semantic HTML
- Sidebar Ads box

## Installation

To get started with Pehtheme Hugo, follow these steps:

1. Install Hugo and create a new site. For detailed instructions, refer to [Hugo's Quick Start Guide](https://gohugo.io/getting-started/quick-start/).

2. Add Pehtheme Hugo to your project:

    ```bash
    $ git clone https://github.com/fauzanmy/pehtheme-hugo.git
    ```

3. Simply copy the following 2 folders and 1 content from the `exampleSite` directory to the root of your project:

    ```bash
    exampleSite/
    ├── assets/
    ├── content/
    └── hugo.toml
    ``` 

4. Start Hugo:

    ```bash
    hugo server
    ```

## Configuration

You can configure the following settings for your Hugo project
 by adding or modifying these lines in your config file `hugo.toml`:

summaryLength = 20 # (approximately 160 characters for 20 words)

[services]
  [services.googleAnalytics]
    id = 'G-MEASUREMENT_ID' # (Your GA-4 analytics code)

  [services.disqus]
    shortname = 'shortname' # (Your Disqus shortname)

[pagination]
  pagerSize = 10 # (Set the desired number of home posts per page)

## Custom Theme

1. Ensure you have NodeJS installed on your desktop.

2. Copy the Node.js configuration files from the `exampleSite` directory to the root of your Hugo project:

    ```bash
        exampleSite/
        ├── package.json
        ├── postcss.config.js
        └── tailwind.config.js
    ``` 

3. Additionally, copy the `exampleSite/input.css` file to the `assets/input.css` directory of your Hugo project.

4. Run the following command to install necessary dependencies:

    ```bash
    npm install
    ```

5. Customize the theme with Tailwind CSS using the following command:

    ```bash
    npm run dev
    ```

6. To build the website, execute the command:

    ```bash
    npm run build
    ```

## License

Pehtheme Hugo is MIT Licensed. For more details, see the [LICENSE](https://github.com/fauzanmy/pehtheme-hugo/blob/main/LICENSE) file.

## Logo Icon

Egg fried icon source: [Bootstrap Icons - Egg Fried](https://icons.getbootstrap.com/icons/egg-fried/)

## Photo Credits

Image credits used in the live preview:

    ```
    Images resource:
    - https://unsplash.com/photos/Smeer5L0tXM
    - https://unsplash.com/photos/2q6C5zDJOsg
    - https://unsplash.com/photos/UNd3lRKhwSw
    - https://unsplash.com/photos/Ed2AELHKYBw
    - https://unsplash.com/photos/rTZW4f02zY8
    - https://unsplash.com/photos/OtXJhYjbKeg
    - https://unsplash.com/photos/ZPP-zP8HYG0
    - https://unsplash.com/photos/ydGRmobx5jA
    - https://pixabay.com/vectors/email-newsletter-email-marketing-3249062/
    ```