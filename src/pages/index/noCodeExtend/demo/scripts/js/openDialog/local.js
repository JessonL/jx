
  export default {
    name: "jxdNcdpExtJsOpendialog.js",
    title: "打开弹窗",
    type: "JXDNExtScriptJS",
    logo: {},
    description: "打开内嵌自定义页面的弹窗",
    author: "",
    version: "0.0.1",
    __local: true,
    source: import("./index.js"),
    
    code: "import { baseDialog, DIALOG_SIZE } from './components/JXDBaseDialog';\r\nimport customPage from './components/customPage.vue';\r\n\r\n/**\r\n * @name 打开弹窗\r\n * @description 打开内嵌自定义页面的弹窗\r\n */\r\nexport function openDialog() {\r\n  baseDialog().show({\r\n    title: '职员信息弹窗',\r\n    size: DIALOG_SIZE.LARGE,\r\n    component: customPage,\r\n    showClose: true,\r\n  });\r\n}\r\n",
  }
  