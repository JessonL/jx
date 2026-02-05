# 设计器属性扩展

设计器属性扩展属于定制化设计器的需求场景，不支持上传zip包运行时热更新模式，使用空环境对设计器进行打包自主部署前端工程。

开发依然使用脚手架生成的项目进行开发，开发流程和组件开发一样，在当前约定的目录下进行开发。

空环境要求：`>= 1.9.4-alpha.1`，可通过脚手架生成`npm init hussar@1.3.0`

- `props/props-form-ext/` 开发表单属性扩展
- `props/props-field-ext/` 开发字段属性扩展

## 表单属性扩展
![](https://pic.imgdb.cn/item/66e24dfdd9c307b7e931904a.png)

目前只提供一个扩展属性分组，不支持创建多个分组，如需求配置多个属性，请在当前分组的入口`index.vue`自己实现多个配置项逻辑。

### 表单属性配置步骤

1. 步骤1：配置 manifest 

```js
{
  title: "表单属性扩展",          // 可选，公共规范
  type: "JXDNExtFormProps",     // 必须，表单属性扩展类型 JXDNExtFormProps
  name: "jxd.ncdp.ext.form",    // 唯一的英文名字，默认即可
  description: "表单属性扩展",    // 可选，公共规范
  logo: "./assets/logo.svg",    // 可选，公开规范
  author: "",                   // 可选，公共规范
  version: "0.0.1",             // 可选，公共规范
  options: {
    groupName: "扩展属性",       // 必须，属性分组名称
    source: {
      index: "./index.vue",     // 必须，组件入口
    }
  },
}
```

2.  步骤2：生成本地 local.js 文件

执行脚本生成本地local文件

```js
"scripts": {
		"local:props": "hussar-cli-service dev --ncdp --entries=./src/props",
	}
```

### 表单属性规范示例

下面是表单`schema`示例，`props` 里的属性可以任意扩展。

```js
form =  {
  version: 0,
  name: 'form',
  title: '未命名表单',
  icon: 'home',
  formType: '0', // 0普通表单，1流程表单
  identity: '',
  namespace: 'com.jxdinfo.elementui.nocode',
  type: 'JXDNForm',
  iconClass: 'ele-xform',
  events: [],
  props: {
    extCSS: '',
    scriptsRefer: {},
    extScripts: [],
    pageScript: {},
    formLayout: 'fixed',
    formWidth: 1000,
    fieldLayout: 1,
    labelAlign: 'left',
    designType: 'default', // default = 默认布局 grid = 自由栅格 excel = 表格布局
    gridLine: 0, // 0 自动 1 始终显示
    labelWidth: 83,
    dataLog: true, // 数据日志
    remark: true, // 评论
  },
  widgets: [],
}
```

### 给表单属性新增其他属性

下面是自定义属性的基本操作代码示例：

```js
<template>
  <div>
    <button @click="onClick" class="select-btn" type="primary" size="small">
      点击选择方案
    </button>
    <div class="select-product">已选方案：{{ model }}</div>
  </div>
</template>
<script setup>
import { computed, inject } from "vue";
import productSelectDialog from "./components/productSelectDialog.js";
// 注入当前组件
const currentWidget = inject("currentWidget");
// 注入历史记录生成方法
const usePropertyLog = inject("usePropertyLog");
// 注入历史栈
const { produce } = inject("historyStack");

const { propertyLog } = usePropertyLog();

const model = computed({
  set(val) {
    // 只有在produce修改属性才会记录在历史栈中，才支持通过前进后退进行历史栈操作
    produce((form) => {
      // 设置表单设自定义属性的值
      form.props.extText = val;
    }, propertyLog("修改表单扩展属性"));
  },
  get() {
    // 回显表单自定义属性的值
    return currentWidget.value.props.extText;
  },
});
const onSelect = (val) => {
  model.value = val;
};
const onClick = () => {
  productSelectDialog().show({ submitFn: onSelect, product: model.value });
};
</script>
```


## 字段属性扩展
![](https://pic.imgdb.cn/item/66e24dfdd9c307b7e9319064.png)

目前只提供一个字段属性分组，不支持创建多个分组，如需求配置多个属性，请在当前分组的入口`index.vue`自己实现多个配置项逻辑。

### 字段属性配置步骤

1. 步骤1：配置 manifest 

```js
{
  title: "字段属性扩展",          // 可选，公共规范
  type: "JXDNExtFieldProps",    // 必须，表单属性扩展类型 JXDNExtFieldProps
  name: "jxd.ncdp.ext.field",   // 唯一的英文名字，默认即可
  description: "字段属性扩展",    // 可选，公共规范
  logo: "./assets/logo.svg",    // 可选，公共规范
  author: "",                   // 可选，公共规范
  version: "0.0.1",             // 可选，公共规范
  options: {
    groupName: "扩展属性",       // 必须，属性分组名称
    source: {
      index: "./index.vue",     // 必须，组件入口
    }
  },
}
```

2. 步骤2：生成本地 local.js 文件

执行脚本生成本地local文件

```js
"scripts": {
		"local:props": "hussar-cli-service dev --ncdp --entries=./src/props",
	}
```

### 字段属性规范示例

下面是`数据选择`组件的`schema`示例

`数据选择`组件的数据源主要配置的是`linkTableInfo`属性中

```js
{
    type: KEY_SCHEMA_TYPE.LINK_FORM,
    label: '数据选择',
    title: '数据选择',
    dataType: 'string',
    dbType: 'varchar',
    iconClass: 'ele-link-form',
    fixedClassName: 'jxd-link-form',
    isRealField: true,
    props: {
      placeholder: '请选择', // 提示语
      exegesis: '', // 帮助提示
      // 关联表单
      linkTableInfo: {
        asyncType: 'currentApp',
        appId: '',  // 表单id
        formId: '', // 表单id
        formTitle: '', // 表单标题，下次回显用
        uri: '',
        // 关联字段
        linkFieldInfo: {
          name: '', // 关联的字段名称
          type: '', // 字段类型
        },
      },
      // 数据范围
      filter: {
        conditions: [
          // {
          //   field: '联动表字段',
          //   fieldType: '', // 联动表字段类型
          //   method: 'EQ', // 操作符
          //   mode: 'custom', // depend SYS
          //   value: '', // 自定义的值
          //   // 当前表单字段
          //   depend: {
          //     field: '当前表单字段',
          //     fieldType: '当前表单字段类型',
          //   },
          // },
        ],
        rel: 'and', // and | or
      },
      dataFillList: [], // 数据填充
      showFields: [], // 显示字段
      // showFields: [{ name: 'xxxxx', isShow: true ,width: '20px', align: 'left'}], // 显示字段
    },
  }
```

### 字段属性代码示例

```js
<template>
  <n-attr-select
    v-model="model"
    :options="{
      options: options,
    }"
  ></n-attr-select>
</template>
<script setup>
import { computed, inject } from "vue";
import { findWithPath } from "@hussar/app-core-share";
// 注入当前组件
const currentWidget = inject("currentWidget");
// 当前选择的组件，包含{name,path}
const selectedWidget = inject("selectedWidget");
// 注入历史记录生成方法
const usePropertyLog = inject("usePropertyLog");
// 注入历史栈
const { produce } = inject("historyStack");

const { propertyLog } = usePropertyLog();

const options = [
  {
    value: "tag1",
    label: "方案一",
  },
  {
    value: "tag2",
    label: "方案二",
  },
  {
    value: "tag3",
    label: "方案三",
  },
];

const model = computed({
  set(val) {
    // 设置属性值需要在produce里设置才能生效，才支持在历史栈的前进后退操作。
    produce((form) => {
      // 在表单中通过路径查找当前组件
      const findWidget = findWithPath(form.widgets, selectedWidget.path);
      // 给当前组件设置自定义字段属性
      findWidget.props.extText = val; // 在当前组件设置扩展属性的值，extText字段名可以自定义
    }, propertyLog("修改字段扩展属性"));
  },
  get() {
    // 回显当前字段的自定义属性
    return currentWidget.value.props.extText;
  },
});
</script>
```