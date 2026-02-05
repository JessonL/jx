<template>
  <div class="app-external-main" :class="(isLoading || pageLoading) ? 'app-main-loading' : ''">
    <div class="skeleton-box" v-if="isLoading || pageLoading">
      <el-skeleton :rows="20" animated />
    </div>
    <router-view v-show="!isMicroApp"></router-view>
    <div
      v-for="container in childAppList"
      :key="container.activeRule[0]"
      :id="container.container.split('#')[1]"
      v-show="isActivePath($route.path, container.activeRule) && noLoading"
      class="child-web-container"
    />
  </div>
</template>
<script>
import Frame from '@/components/frame/index';
import { isActivePath, isMainApp } from '@/qiankun/helper';
import { getAllMicroAppList, isMicroAppPath } from '@/qiankun/config/microApps';

export default {
  name: 'ExternalLayout',
  components: {
    // eslint-disable-next-line vue/no-reserved-component-names
    Frame
  },
  computed: {
    childAppList() {
      if (!isMainApp()) {
        return [];
      }
      return getAllMicroAppList();
    },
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
    noLoading() {
      if (!this.isLoading && !this.pageLoading) {
        return true;
      } else {
        return false;
      }
    },
    isMicroApp() {
      // 如果不是主应用(即：可能是子应用，也可能是独立应用)
      if (!isMainApp()) {
        return false;
      } else {
        // 预加载子应用
        // this.$store.dispatch('microAppStore/preloadChildApp', this.$route);
      }
      const path = this.$route.path;
      const p = path.replace('/external', '');
      const isMicroApp = isMicroAppPath(p);
      // 如果当前路由是子应用，则去加载子应用
      if (isMicroApp) {
        this.$store.dispatch('microAppStore/loadChildApp', this.$route);
      }
      return isMicroApp;
    },
  },
  watch: {
    // '$route.path':{
    //   handler(nl){
    //     this.checkIsMicroApp(nl)
    //   },
    //   immediate:true
    // }
  },
  mounted () {
    console.log('external component');
  },
  methods: {
    isActivePath,
    getAllMicroAppList,
    checkIsMicroApp(path) {
      const p = path.replace('/external', '');
      const isMicroApp = isMicroAppPath(p);
      // 如果当前路由是子应用，则去加载子应用
      if (isMicroApp) {
        this.$store.dispatch('microAppStore/loadChildApp', this.$route);
      }
    }
  }
};

</script>

  <style scoped lang="scss">
  @media screen and (max-width: 1180px) {
    .app-external-main {
      overflow: auto !important;
    }
  }
  .app-external-main {
    height: calc(100%);
    position: relative;
    padding: 0;
    overflow-x: hidden;
    overflow-y: auto;

    &.app-main-loading {
      overflow: hidden;
    }

    .skeleton-box {
      height: 100%;
      padding: 12px;
      overflow: hidden;
      position: absolute;
      z-index: 3000;
      width: 100%;
      background: #fff;
      :deep(.el-skeleton) {
        background: #fff;
      }
    }

    .main-web-container {
      height: 100%;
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
  </style>
