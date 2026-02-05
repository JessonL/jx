import { joinPath } from 'hussar-qiankun-helper';

export function handleResourceToRoute(resource) {
  const route = { meta: { strategy: false }};
  if (resource.path) {
    route.path = joinPath('/', resource.serviceName, resource.path);
  }
  // route.path = resource.path;
  // 从 path 转驼峰生成 vue 组件名称，用于 <keep-alive> 识别缓存
  route.name = (resource.path || '').split(/\//g)
    .filter(Boolean)
    .map(segment => segment[0].toUpperCase() + segment.slice(1))
    .join('');
  if (resource.resourceName) route.meta.title = resource.resourceName;
  route.meta.keepAlive = (resource.keepAlive === '1');
  route.component = () => import((`@/pages/index/views${resource.component}`));
  return route;
}
