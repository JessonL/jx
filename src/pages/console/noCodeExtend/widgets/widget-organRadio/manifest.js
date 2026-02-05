module.exports = {
  type: 'JXDNExtWidget', // JXDNExtWidget = 拓展表单组件 JXDNExtPage = 自定义页面
  logo: './assets/logo.svg',
  title: '组织类型', // 组件名称
  name: 'jxd.ncdp.ext.widget.organType', // 唯一的英文名字
  description: '组织类型选择器', // 组件描述
  author: 'BWY',
  version: '0.0.1',
  options: {
    icons: {
      widget: './assets/logo.svg', // 配置设计器图标
      outline: './assets/outline.svg', // 表单设计器内的大纲图标
    },
    source: {
      preview: './preview.vue', // 设计器预览组件 preview
      show: './show.vue', // 数据展示组件 show
      // "component": "./index.vue", // 1、指定前端渲染组件，PC端和移动端共用一个组件
      index: './index.vue', // 表单控件渲染组件 index
    },
    setting: {
      arrow_in_children_table: true, // 组件是否允许拖放到子表中，默认为false
      arrow_children_table_brief: true, // 子表子字段摘要设置，需要下开启 arrow_in_children_table
    },
    property: [
      {
        label: '属性',
        value: 'base',
        children: [
          {
            name: '标题',
            children: ['title'],
          },
          {
            name: '宽度',
            component: 'widthGroup',
          },
          {
            name: '拓展属性',
            children: ['ext'], // 使用的schema.props.extProps编辑器用于拓展组件的属性，以JSON形式展示，可增加多个配置项
          },
        ],
      },
      {
        label: '高级',
        value: 'advance',
        children: [
          {
            name: '字段标识',
            children: ['name'], // 使用的schema.name编辑器用于展示字段唯一标识
          },
        ],
      },
    ],
    schema: {
      type: 'JXDNExtWidget',
      label: '组织类型',
      title: '组织类型',
      titleHidden: false, // 是否隐藏标题
      props: {
        exegesis: '', // 在拓展属性支持设置type切换不同的类型，支持的值为1、2、3
        placeholder: '请输入',
        width: 260,
        isClearable: true,
        options: [],
        defaults: {
          defaultValueType: 'custom', // 'custom' = 自定义 'dataLinkage' = 数据联动 'formula' = '函数计算'
          value: '',
          isDefaultValue: true,
        },
      },
    },
  },
};
