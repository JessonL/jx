# hussar-front/src/assets 静态文件目录

## css 样式

此文件已弃用，为保证兼容性，保留此文件夹
新规范的css代码统一放到 `hussar-front/src/styles`,并建议使用scss

## font 字体

此文件中用来放置的是iconfont字体图标库
定制化项目如果需要新增iconfont字体图标库，可以放到此目录下
可视化设计器提供了选择字体图标的功能，字体图标放到 `hussar-front/src/assets/font` 目录下
新规范推荐平台使用svg,放到 `hussar-front/src/icons` 目录下

## img 图片

平台规范，所有hussar-front中的图片放到 `hussar-front/src/assets/img` 文件夹下
这样可以保证，可视化设计器的选择图片，可以读取到此目录下的文件
同时，可视化设计器上传后的图片，会放到此文件夹下的 `background_upload`文件夹中
可视化设计器一定会用到的图片：
`hussar-front/src/assets/img/defaultImg.png` [Image.java]

## icon、flowChart、submitUser

这些文件夹的内容不再维护，已弃用，为保证平台兼容性，保留此文件夹.
其中， `hussar-front/src/assets/flowChart/noFlowChart.svg` 这个图标在可视化设计器后端模板[el_flowChart.ftl]中使用

## js

地图数据，可视化设计器的echarts组件会使用
`hussar-front/src/assets/js/setting.js` 可视化设计器[HScatterMapEchartsVisitor.java、ScatterMapEchartsVisitor.java]中使用

## json

主要放置了一些echarts地图需要的json数据，可视化设计器的echarts组件会使用
`hussar-front/src/assets/json`
可视化设计器[el_faultMapEcharts_Success.ftl、el_scatterMapEcharts_Success.ftl、el_scatterMapEcharts_watch.ftl、el_scatterMapEcharts_watch.ftl]
中使用

## languages

国际化翻译语言包
平台新版本暂不支持国际化翻译，此文件夹中的为旧版代码，为兼容性一直保留。目前无需维护

## theme

主题配置相关scss,主题修改字体样式后发布，会重新生成此文件