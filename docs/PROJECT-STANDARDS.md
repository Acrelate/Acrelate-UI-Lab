# 作品目录规范

## 目录结构

每个作品独立放在 `projects/{project-id}/`：

```text
projects/{project-id}/
├── project.json
├── README.md
├── package.json
├── index.html
├── src/
├── public/
└── LICENSE (适用时)
```

不同作品可以按技术栈调整内部目录，但根目录必须保留 `project.json` 和 `README.md`。

## 元数据

所有项目必须符合 [project.schema.json](../schemas/project.schema.json)。

- `id` 必须与目录名一致且全仓库唯一。
- `thumbnail` 必须是项目目录内的相对路径。
- `status=draft` 不进入公开 Gallery。
- `status=published` 才能进入默认展示。
- `license` 表示代码授权；素材授权另行记录。

## 构建与运行

每个作品自行声明依赖和脚本。根目录不假设所有作品使用相同工具链。作品的构建输出不得提交到 Git。
