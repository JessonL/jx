import { loadMicroApp } from 'qiankun';
import {
  getAllMicroAppList,
  getAllPreloadMicroAppList,
  getMicroAppByPath,
  getMicroApps
} from '@/qiankun//config/microApps';
import { getMicroAppConfig } from '@/qiankun//config/microAppConfig';
import { pager, getFirstSegmentPath } from 'hussar-qiankun-helper';
import { isActivePath } from '@/qiankun/helper';
import { hussar_t } from 'hussar-i18n';
export default {
  namespaced: true,
  state: {
    //  微应用是否加载中
    loading: false,
    // 微应用是否加载失败
    error: false
  },
  getters: {
    loading: state => state.loading,
    error: state => state.error
  },
  // getters,
  mutations: {
    SET_LOADING: (state, loading) => {
      state.loading = loading;
    },
    SET_ERROR: (state, error) => {
      state.error = error;
    }
  },
  actions: {
    setChildApp({ commit }) {
      // eslint-disable-next-line no-async-promise-executor
      return new Promise(async resolve => {
        // todo 从后端获取
        const { data } = await getMicroApps();
        let microApps = [];
        if (data) {
          microApps = data.map(item => {
            return {
              ...item,
              preload: item.preload === '1',
              // preload: false,
              loaded: false
            };
          });
        }
        commit('SET_CHILD_APPS', microApps);
        resolve(microApps);
      });
    },
    /**
     * 加载某一个微应用
     * @param commit
     * @param state
     * @param info
     * @returns {Promise<unknown>}
     */
    loadChildApp({
      commit,
      dispatch,
      state,
      rootState
    }, info) {
      return new Promise(resolve => {
        let isLoad = false;
        const path = info.path;
        // const firstSegmentPath = '/' + getFirstSegmentPath(path);
        const childAppList = getAllMicroAppList();
        // 子应用为空则不处理
        if (childAppList.length === 0) {
          return resolve();
        }
        childAppList.some((app, index) => {
          // if (firstSegmentPath === app.activeRule) {
          if (isActivePath(info.path, app.activeRule)) {
            if (!app.loaded) {
              isLoad = true;
              // todo 子应用的页面资源
              // 根据当前激活的路由，去路由表中找当前应用下的所有资源转的路由

              // 微应用缓存问题
              dispatch('changeLoading', true);
              console.time(hussar_t({ key: 'axiosMsg.loadTime', fallbackStr: '子应用加载计时' }));
              app.Instance = loadMicroApp({
                ...app,
                props: {
                  app,
                  mainVue: window.mainVue,
                  childVue: window.proxy?.childVue,
                  microAppResources: app.microAppResources,
                  pager,
                  tenantType: window.tenantType
                }
              },
              getMicroAppConfig(app)
              );
              app.Instance.mountPromise
                .then(() => {
                  dispatch('changeLoading', false);
                })
                .catch(() => {
                  dispatch('changeError', true);
                }).finally(() => {
                  console.timeEnd(hussar_t({ key: 'axiosMsg.loadTime', fallbackStr: '子应用加载计时' }));
                });

              app.Instance.loadPromise.then(() => {
                resolve();
                app.loaded = true;
              }).catch((err) => {
                console.error(`${app.name}` + hussar_t({ key: 'axiosMsg.appLoadFail', fallbackStr: '微应用加载失败' }), err);
                app.loaded = false;
                // todo 刷新浏览器，子应用加载报错
                window.vm.$message.error(`${app.name}` + hussar_t({ key: 'axiosMsg.appLoadFail', fallbackStr: '微应用加载失败' }));
              }).finally(() => {

              });
            } else {
              // app.update().then(()=>{
              //   resolve();
              //   console.log(`子应用 ${app.name} 更新了`)
              // })
            }
            return true;
          } else {
            return false;
          }
        });
        if (!isLoad) {
          resolve();
        }
      });
    },
    /**
     * 每次关闭标签页的时候，卸载子应用，每次打开标签页的时候重新加载子应用，切换标签页不需要加载或者卸载子应用
     * @param state
     * @param info
     * @returns {Promise<unknown>}
     */
    unmountChildApp({ state }, info) {
      return new Promise(resolve => {
        const path = info.path;
        const microApp = getMicroAppByPath(path);
        if (microApp) {
          // 必须延时，否则appLayout.vue重新加载子应用后还是没有销毁
          // setTimeout(() => {
          microApp.loaded = false;
          microApp.Instance.unmount().then(() => {
            console.log(
              '%c MicroApp is unmount %s',
              'color: red; background: yellow;',
              microApp.name
            );
          }).finally(() => {
            resolve();
          });
          // });
        } else {
          resolve();
        }
      });
    },
    preloadChildApp({
      dispatch,
      state
    }, route) {
      return new Promise(async resolve => {
        const microApp = getMicroAppByPath(route.path);
        const preloadChildAppList = getAllPreloadMicroAppList();
        for (const childApp of preloadChildAppList) {
          // 刷新浏览器，若地址栏访问的是子应用的路由，则不预加载此子应用
          if (microApp && microApp.name === childApp.name) {
            continue;
          }
          // 已经加载过了，无需处理
          if (childApp.loaded) {
            continue;
          }
          console.log(
            '%c MicroApp start preload %s',
            'color: red; background: yellow;',
            `[${childApp.name}]`
          );
          await dispatch('loadChildApp', {
            path: childApp.activeRule
          });
        }
        resolve();
      });
    },
    changeLoading({ commit }, loading) {
      commit('SET_ERROR', false);
      commit('SET_LOADING', loading);
    },
    changeError({ commit }, error) {
      commit('SET_LOADING', false);
      commit('SET_ERROR', error);
    }
  }
};
