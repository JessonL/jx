/**
 * 后端返回的资源信息
 */
export default class PageResource {
  constructor(props) {
    this.id = props.id; // 主键id
    this.text = props.text || ''; // 名称
    this.serviceName = props.serviceName || ''; // 微服务的服务名
    this.path = props.path || ''; // 资源路径
    this.openMode = props.openMode || ''; // 资源的打开方式 '1': 外部打开并去除厂字形框架的页面, '0' 外部链接
    this.component = props.component || ''; // 当资源策略为外部链接时，menu.component=>menuRoute.meta.externalLinks
    this.keepAlive = props.keepAlive; // 是否缓存('1'代表缓存)
    this.strategy = props.strategy || ''; // 资源策略（ 0：hussar-front 项目内部 views 页面，1：NPM 包提供的页面，2：hussar-front 项目内部 pages 打包出的不重启页面，3：外部链接，例如可视化设计器）
  }
}
