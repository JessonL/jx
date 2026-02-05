/**
 *微应用apps
 * @name: 微应用名称 - 具有唯一性
 * @entry: 微应用入口.必填 - 通过该地址加载微应用，
 * @container: 微应用挂载节点 - 微应用加载完成后将挂载在父应用的该节点上，注意不能和父容器的挂载节点重复！！！
 * @activeRule: 微应用触发的路由规则 - 触发路由规则后将加载该微应用 推荐使用 '/'+微应用名称
 * @preload: 是否预加载 - 为 true 代表一登录就加载该子应用
 */

/**
 * 微应用标识的几重作用：
 * 标识应用的唯一性；
 * 代表前后端项目的项目名，前后端代码项目的文件夹名称
 * 与前端的package.json中的name保持一致
 * 代表子应用路由的激活规则
 * 代表微服务的服务标识（微服务环境下，服务标识要和应用标识保持一致）
 */
import { hussarAxiosRequestUtils } from 'hussar-base';
import { mainAppHelper } from 'hussar-qiankun-helper';
import { isActivePath } from '@/qiankun/helper';
import { isMainApp } from '@/qiankun/helper';
export const {
  initAllMicroAppList,
  getAllMicroAppList,
  getAllPreloadMicroAppList,
  // isMicroAppPath,
  getMicroAppByPath
} = mainAppHelper.childAppConfigHelper;

// 子应用列表（示例）
const microApps = [
  {
    name: 'hussar-front-child', // 子应用名称 pkg.name
    entry: '//localhost:18081',
    container: '#hussar-front-child',
    activeRule: '/hussar-front-child'
  },
  {
    name: 'hussar-front-child2',
    entry: '//localhost:18082',
    container: '#hussar-front-child2',
    activeRule: '/hussar-front-child2'
  },
  {
    name: 'hussar-child-demo', // 子应用名称 pkg.name
    entry: '//localhost:18080',
    container: '#hussar-child-demo',
    activeRule: '/hussar-child-demo'
  }
];

export const isMicroAppPath=(path)=> {
  // const firstSegmentPath = '/' + getFirstSegmentPath(path);
  let flag = false
  const apps = getAllMicroAppList()
  for (let i = 0; i < apps.length; i++) {
    const app = apps[i]
    if(app.activeRule&&path){
      const  isac = isActivePath(path, app.activeRule)
      if(isac) return true
    }
  }
  return false
}

/**
 * 从后端获取微应用
 * @param app
 * @returns {*}
 */
export const getMicroApps = async () => {
  if(!isMainApp()){
      return false
  }
  const {data} = await hussarAxiosRequestUtils.getAction(
    '/hussarBase/application/micro/searchConf'
  );
  let list = []
  if (data) {
    // 后端应用配置返回的优先使用
    list = [...data];
    for (const m of microApps) {
      if (!list.some(item => item.name === m.name)) {
        list.push(m)
      }
    }
  } else {
    list = [...microApps];
  }
  for (let i = 0; i < list.length; i++) {
    const app = list[i];
    const tempActiveRule = app.activeRule;
    app.activeRule = [tempActiveRule, `/external${tempActiveRule}`];
  }

  // console.table('获取到的应用配置列表为:', list);
  initAllMicroAppList(list);
};
