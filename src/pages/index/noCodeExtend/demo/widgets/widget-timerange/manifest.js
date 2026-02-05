module.exports = {
  type: "JXDNExtWidget", // 二次开发类型 JXDNExtWidget表示自定义组件
  logo: "./assets/logo.svg", // 组件打包后显示的logo的路径
  title: "时间区间", // 组件名称
  name: "jxd.ncdp.ext.widget.timerange", // 组件唯一标识
  description: "时间区间选择器", // 组件描述
  author: "@HUSSAR-FE", // 组件开发者
  version: "0.0.1", // 组件版本号

  // 组件配置项
  options: {
    icons: {
      widget: "./assets/widget.svg", // 表单设计器左侧组件列表的图标
      outline: "./assets/outline.svg", // 表单设计器内的大纲图标
    },
    // 组件源码路径
    source: {
      preview: "./widget-designer.vue", // 组件在设计器中渲染时的源码
      show: "./widget-table.vue", // 组件在表格中渲染时的源码
      index: "./widget-form.vue", // 组件在表单中渲染时的源码
    },
    // 组件默认配置
    setting: {
      no_form_item_title: false, // 是否隐藏表单标题，默认为false，为true时不展示表单中此组件的标题和大纲图标
      arrow_in_children_table: true, // 组件是否允许拖放到子表中，默认为false
      arrow_children_table_brief: true, // 子表子字段摘要设置，默认为false，需要开启arrow_in_children_table
    },
    // 组件属性配置
    property: [
      {
        label: "属性", // 面板名称
        value: "base", // 面板类型
        children: [ // 面板中包含的配置项
          {
            name: "标题", // 配置项名称，对应一个折叠面板
            children: ["title"], // 使用的schema.title编辑器用于配置组件标题，折叠面板下可定义多个配置项
          },
          {
            name: "宽度",
            component: "widthGroup", // 使用的schema.props.width编辑器用于配置组件宽度
          },
          {
            name: "字段说明",
            children: ["exegesis"], // 使用的schema.props.exegesis编辑器用于配置字段说明
          },
          // {
          //   name: "提示语",
          //   children: ["placeholder"],
          // },
          {
            name: "拓展属性",
            children: ["ext"], // 使用的schema.props.extProps编辑器用于拓展组件的属性，以JSON形式展示，可增加多个配置项
          },
        ],
      },
      {
        label: "高级",
        value: "advance",
        children: [
          {
            name: "字段标识",
            children: ["name"], // 使用的schema.name编辑器用于展示字段唯一标识
          },
        ],
      },
    ],
    schema: {
      type: "JXDNExtWidget",
      label: "时间区间",
      title: "时间区间",
      titleHidden: false,
      props: {
        exegesis: "",
        placeholder: "请输入",
        width: 260,
        isClearable: true,
        extProps: JSON.stringify({ format: "HH:mm", separator: '~' }, null, 2),
        defaults: {
          defaultValueType: "custom",
          value: "",
          isDefaultValue: true,
        },
      },
    },
  },
};
