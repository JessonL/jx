# hussar-front/src/styles scss样式目录

## console

此目录下放置console端的组件的公共样式，按组件进行分类
比如按钮、日期选择、弹窗、抽屉、输入框、表格、树、滚动条等

## index

此目录下放置index端的组件的公用样式，按组件进行分类
多数是可视化设计器组件用到的样式
比如：条形码解析组件、按钮组件、日期选择、单图片上传等

## hussar-front/src/styles/consoleIndex.scss

此文件为console端的公共样式主文件，console文件夹中的组件样式最后均引入此文件，
然后此文件会引入到入口文件 `hussar-front/src/pages/console/index.js`

## hussar-front/src/styles/index.scss

此文件为index端的公共样式主文件，index文件夹中的组件样式最后均会引入到此文件中，
然后此文件会引入到入口文件  `hussar-front/src/pages/index/index.js`

## hussar-front/src/styles/sidebar.scss

console端的左侧菜单样式文件

## hussar-front/src/styles/transition.scss

全局动效样式文件，切换页面时用到
`hussar-front/src/pages/index/views/layout/components/AppMain.vue`
`hussar-front/src/pages/console/views/layout/components/AppMain.vue

## 注意

新增门户的样式文件步骤：

1. 在 `hussar-front/src/styles/index` 中增加组件样式文件
2. 将上一步的样式文件添加到 `hussar-front/src/styles/index.scss。
   示例：

```sass
@import "~@/styles/index/barcode.scss";
```

定制化项目推荐新增自己的样式文件，不要直接修改平台自带的样式文件，避免平台升级时代码冲突