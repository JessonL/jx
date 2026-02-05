<template>
  <section class="app-main" :class="(isLoading || pageLoading) ? 'app-main-loading' : ''">
    <div class="skeleton-box" v-if="isLoading || pageLoading">
      <el-skeleton :rows="20" animated />
    </div>
    <transition name="fade-transform" mode="out-in">
      <!-- <div v-show="noLoading" :class="(noLoading && !isMicroApp && !$route.meta?.strategy) ? 'main-web-container' : ''"> -->
      <div id="main-web-container" :class="(noLoading && !isMicroApp && !$route.meta?.strategy && !$route.meta.externalLinks) ? 'main-web-container' : ''">
        <keep-alive :include="cachedViews" max="defaultSettings.tagsViewLengthMax">
          <template v-if="$route.meta && !$route.meta.strategy">
            <router-view :key="routerKey" />
          </template>
        </keep-alive>
      </div>
    </transition>
    <!-- 外部链接 -->
    <!-- <Frame v-show="$route.meta.externalLinks" /> -->
    <!-- 如果当前页面不是微应用，再渲染Frame，否则会404 -->
    <frame v-show="!isMicroApp&&$route.meta.strategy || $route.meta.externalLinks" />
    <!-- <Frame v-if="!isMicroApp && noLoading" v-show="!isMicroApp&&$route.meta.strategy" /> -->
    <div
      v-for="container in childAppList"
      :key="container.activeRule[0]"
      :id="container.container.split('#')[1]"
      v-show="isActivePath($route.path, container.activeRule) && noLoading"
      class="child-web-container"
    />
  </section>
</template>

<script>
import * as HussarRouter from '@/utils/HussarRouter';
import Frame from '@/components/frame/index';
import { isActivePath, isMainApp } from '@/qiankun/helper';
import { getAllMicroAppList, isMicroAppPath } from '@/qiankun/config/microApps';
import { decrypto } from 'hussar-base';
import { _ } from 'core-js';
import '../../../../../../setLocals';

import { setWatermark } from '@/pages/index/utils/waterMark';
const defaultSettings = require('@/config/settings');

export default {
  name: 'AppMain',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { Frame },
  computed: {
    pageLoading() {
      return this.$store.state.app.loading;
    },
    // 从Vuex Store中导出这两种状态
    isLoading() {
      if (!isMainApp()) {
        return false;
      }
      return this.$store.state.microAppStore.loading;
    },
    isError() {
      if (!isMainApp()) {
        return false;
      }
      return this.$store.state.microAppStore.error;
    },
    isMicroApp() {
      // 如果不是主应用(即：可能是子应用，也可能是独立应用)
      if (!isMainApp()) {
        return false;
      } else {
        // 预加载子应用
        // this.$store.dispatch('microAppStore/preloadChildApp', this.$route);
      }
      const isMicroApp = isMicroAppPath(this.$route.path);
      // 如果当前路由是子应用，则去加载子应用
      if (isMicroApp) {
        this.microLoadChildApp();
      }
      return isMicroApp;
    },
    childAppList() {
      if (!isMainApp()) {
        return [];
      }
      return getAllMicroAppList();
    },
    noLoading() {
      if (!this.isLoading && !this.pageLoading) {
        return true;
      } else {
        return false;
      }
    },
    cachedViews() {
      return this.$store.state.tagsView.cachedViews;
    },
    routerKey() {
      for (let i = 0; i < this.$children.length; i++) {
        if (this.$children[i] && this.$children[i].$vnode.parent && this.$children[i].$vnode.parent.componentInstance) {
          this.$store.dispatch('tagsView/updateCaCheKeys', this.$children[i].$vnode.parent.componentInstance.cache);
          break;
        }
      }
      const _route = this.$route;
      const query = _route.query && _route.query.q ? decrypto(_route.query.q) : _route.query;
      const thisRoute = {
        ..._route,
        query
      };
      if (thisRoute && thisRoute.query && thisRoute.query.systemParams) {
        return HussarRouter.getFullPath(thisRoute, true);
      }
      if (thisRoute.query && thisRoute.query.tabName) {
        return thisRoute.query.tabName;
      }
      if (thisRoute.query && thisRoute.query.refresh) {
        if (Object.keys(thisRoute.query).length === 1) {
          return thisRoute.path;
        } else {
          let fullPath = thisRoute.fullPath;
          if (fullPath.indexOf('?refresh=true') > 0) {
            fullPath = fullPath.replace('refresh=true&', '');
          } else if (fullPath.indexOf('&refresh=true') > 0) {
            fullPath = fullPath.replace('&refresh=true', '');
          }
          return fullPath;
        }
      }
      return thisRoute.fullPath;
    },
    appId() {
      return this.$store.getters.appId;
    }
  },
  watch: {
    $route: {
      handler(val) {
        if (val.path === '/index') {
          this.upDataClass();
        }
        if (!this.appId) { // 应用端已经统一加水印了,所以不需要以下操作
          let appId;
          if (val.path.indexOf('/appId/') > -1 && true) {
            appId = val.path.split('/')[2];
          }
          this.$nextTick(() => {
            // 添加门户端的应用水印
            setWatermark(appId, 'main-web-container');
          });
        }
      },
      immediate: true
    }
  },

  methods: {
    microLoadChildApp() {
      const self = this;
      self.$nextTick(() => {
        self.$store.dispatch('microAppStore/loadChildApp', self.$route);
      });
    },
    isActivePath,
    getAllMicroAppList,
    // 手动修改框架宽度然后复原，以触发vue-grid-layout的自动更新,解决工作台布局错乱问题
    upDataClass() {
      const element = document?.getElementById('main-web-container') || null;
      if (element) {
        element.style.setProperty('width', '99%', 'important');
        setTimeout(() => {
          element.removeAttribute('style');
        }, 0);
      }
    }

  }
};
</script>

<style lang="scss" scoped>
@media screen and (max-width: 1180px) {
  .app-main {
    overflow: auto !important;
  }
}
.app-main {
  height: calc(100% - 32px);
  position: relative;
  padding: 0;
    overflow-x: hidden;
    overflow-y: auto;

  &.app-main-loading {
    overflow: hidden;
    padding: 8px;
  }

  .skeleton-box {
    height: calc(100% - 16px);
    padding: 20px;
    overflow: hidden;
    position: absolute;
    z-index: 3000;
    width: calc(100% - 16px);
    background: #fff;
    :deep(.el-skeleton) {
      background: #fff;
    }
  }

  .main-web-container {
    height: 100%;
  }

  .main-web-container:has(.app-view-layout) {
    height: calc(100% - 16px);
    width: calc(100% - 16px);
    .app-view-layout{
      margin: 8px;
      padding: 0;
    }
  }

  :deep(.child-web-container) {
    height: 100%;
    padding: 12px;
    background: #fff;

    /*解决开启严格样式隔离时，子应用容器高度为0问题*/
    > div:nth-child(1) {
      height: 100%;
    }
  }
}
.main-web-skeleton {
  position: absolute;
  width: 100%;
  height: 100%;
}
</style>
