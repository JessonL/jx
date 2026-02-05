
/* 文件通过脚本自动生成, 请勿直接修改! */

export default {
  name: 'jxdNcdpExtJsDemo',
  title: '扩展脚本Demo',
  type: 'JXDNExtScriptJS',
  description: '扩展脚本',
  author: '',
  version: '0.0.1',
  __local: true,
  source: import('./index.js'),
  code: "import dayjs from 'dayjs';\n/**\n * @name 清空值\n * @description 清空组件的值\n * @param filed 组件标识\n */\nexport function clearVaL(filed) {\n  this.$form(filed).setValue(null);\n}\n\n/**\n * @name 禁用组件\n * @description 将组件的状态设为禁用状态\n * @param filed 组件标识\n */\nexport function setDisable(filed) {\n  this.$form(filed).setBehavior('DISABLED');\n}\n\n/**\n * @name 格式化2\n * @description 将组件的状态设为禁用状态\n * @param filed 组件标识\n */\nexport function format(filed) {\n  const value = this.$form(filed).getValue();\n  const formatValue = dayjs(value).format('DD/MM/YYYY'); // '25/01/2019'\n  this.$form(filed).setValue(formatValue);\n}\n"
};
