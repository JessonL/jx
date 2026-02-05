// 默认动态导入全部 local.js
const context = require.context('.', true, /local\.js$/);
const locals = [];
context.keys().forEach((fileName) => {
  locals.push(context(fileName).default);
});
export default locals;
