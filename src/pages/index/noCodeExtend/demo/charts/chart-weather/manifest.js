module.exports = {
  type: "JXDNExtChart",
  title: "天气",
  name: "jxd.ncdp.ext.chart.weather",
  description: "实时天气支持类型切换1,2,3",
  author: "",
  version: "0.0.1",
  options: {
    icon: "./assets/widget.svg",
    source: {
      index: "./index.vue",
    },
    widget: {
      type: "extend_chart", // 固定值-数据看板中的组件类型
      w: 8, // 组件拖出时的默认宽度
      h: 4, // 组件拖出时的默认高度
      props: {
        exegesis: "在拓展属性支持设置type切换不同的类型，支持的值为1、2、3",
        extProps: JSON.stringify({ type: 2 }, null, 2), // 拓展属性
      },
    },
  },
};
