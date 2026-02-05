# 数据看板项目

## 子包依赖关系

```sh
- hussar-dashboard 
    - @hussar/board-designer 看板设计器
        - @hussar/board-renderer 看板渲染器
            - @hussar/chart-renderer 图表渲染器

    - @hussar/chart-designer 图表渲染器
        - @hussar/chart-renderer 图表渲染器
          - @hussar/chart-widgets  图表组件库
```