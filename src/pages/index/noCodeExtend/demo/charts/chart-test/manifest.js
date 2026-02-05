module.exports = {
  type: "JXDNExtChart", // 仪表盘扩展组件
  title: "测试组件", // 组件名称
  name: "jxd.ncdp.ext.chart.test", // 唯一的英文名字
  description: "", // 组件描述
  author: "",
  version: "0.0.1",
  options: {
    icon: "./assets/widget.svg", // 配置设计器图标
    source: {
      index: "./index.vue",
    },
    widget: {
      type: "extend_chart",
      w: 5,
      h: 2,
      minW: 3,
      minH: 2,
      props: {
        exegesis: "",
        extProps: JSON.stringify({}, null, 2),
      },
    },
  },
};
