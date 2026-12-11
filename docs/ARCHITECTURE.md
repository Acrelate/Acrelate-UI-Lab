# 架构说明

## 当前阶段

当前仓库先完成基础目录和元数据规范，不提前实现完整 Gallery 或部署流水线。

## 目标架构

```text
projects/*/project.json
        |
        v
scripts/validate-projects.mjs
        |
        v
scripts/generate-catalog.mjs
        |
        v
apps/showcase/src/generated/catalog.json
        |
        v
Gallery / Preview
```

## 边界原则

- `projects/`：每个作品独立维护源码、依赖、运行说明和资源。
- `apps/showcase/`：未来的展示主站，只消费生成的 Catalog。
- `packages/`：目前不创建共享包；有明确复用需求后再添加。
- `schemas/`：定义作品元数据结构。
- `scripts/`：只放可复用的仓库级校验和生成脚本。
- `docs/`：维护架构、作品规范和授权规则。

## 后续阶段

1. Phase 0：清理旧结构、盘点保留作品、明确元数据与版权规则。
2. Phase 1：实现 Showcase Gallery 和 Preview 最小闭环。
3. Phase 2：完善项目自动发现、构建和静态产物汇总。
4. Phase 3：建立 CI 与 Pages 部署。
5. Phase 4：完善外部贡献流程与开源发布准备。

## 部署注意事项

仓库当前为 Private。是否能使用 GitHub Pages 取决于组织套餐与仓库可见性。未确认条件前不创建会误导用户的自动部署工作流，也不修改仓库可见性。
