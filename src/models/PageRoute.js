/**
 * 页面资源转换成的路由信息
 */
export default class PageRoute {
  constructor(props) {
    this.id = props.id; // 主键id
    this.path = props.path || ''; // 路由路径（微服务下需要拼接上serviceName）
    this.name = props.name || ''; // 路由名称（微服务下需要拼接上serviceName）
    this.component = props.component || ''; // 必须是懒加载，keep-alive缓存的时候,使用的是vue组件的name,而代码中使用的是路由的name.因此必须保证组件的name 与 路由的name 相等
    this.meta.title = props.meta.title || ''; // 名称(资源)
    this.meta.keepAlive = props.meta.keepAlive || false; // 是否缓存(true代表缓存)
    this.meta.strategy = props.meta.strategy || false; // 是否是不重启环境
    this.meta.url = props.meta.url || ''; // 不重启环境下的url,例如xxx.html
    this.meta.isOutsideLayout = props.meta.isOutsideLayout || false; // 是否是框架页外打开，只有带 /external的这个值才是true
    this.meta.externalLinks = props.meta.externalLinks || ''; // 外部链接，当菜单是外部链接（PageResource.openMode=’0‘）时，存在此值
    this.openMode = props.openMode || ''; // 菜单打开模式(0: 在内部厂字形框架打开的页面,1: 外部打开并去除厂字形框架的页面)
    this.strategy = props.strategy || ''; // 资源策略（ 0：hussar-front 项目内部 views 页面，1：NPM 包提供的页面，2：hussar-front 项目内部 pages 打包出的不重启页面，3：外部链接）
  }
}
