/**
 * 微应用的配置信息
 * @param app
 * @returns {{sandbox: {experimentalStyleIsolation: boolean, strictStyleIsolation: boolean}}}
 * 使用文档见 https://qiankun.umijs.org/zh/api#loadmicroappapp-configuration
 * 当配置为 { strictStyleIsolation: true } 时表示开启严格的样式隔离模式。这种模式下 qiankun 会为每个微应用的容器包裹上一个 shadow dom 节点，从而确保微应用的样式不会对全局造成影响
 * 实验性的样式隔离特性：当 experimentalStyleIsolation 被设置为 true 时，qiankun 会改写子应用所添加的样式为所有样式规则增加一个特殊的选择器规则来限定其影响范围
 */
export const getMicroAppConfig = (app) => {
  // 需要修改哪个微应用的配置可以在这里进行修改
  switch (app.name){
    // case 'hussar-child1':
    //   return {
    //     sandbox: {
    //       speedy: true,
    //       strictStyleIsolation: true, // shadow dom
    //       // experimentalStyleIsolation: true // 样式隔离
    //     }
    //   }
    default:
      return {
        sandbox: {
          speedy: process.env.NODE_ENV === 'production',
          // strictStyleIsolation: true,
          // experimentalStyleIsolation: true // 样式隔离
        }
      }
  }

};
