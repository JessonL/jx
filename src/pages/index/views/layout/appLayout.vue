<template>
  <div
    :class="classObj"
    class="app-wrapper"
  >
    <div class="layout app-layout" :class="{'no-frame': !hasFrame}">
      <application v-if="appId && appInfo.appStatus !== '-1'" />
      <div
        v-else
        class="layout-no-app"
      >
        <img :src="require('@hussar/assets/images/app/app-under-maintenance.png')" />
        <div class="title">{{ hussar_t({ key: 'noForm', fallbackStr: '暂无表单' }) }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import Application from '@/pages/index/views/layout/components/LayoutType/Application';
import ResizeMixin from '@/pages/index/views/layout/mixin/ResizeHandler';
import { personalizedConfApi } from 'hussar-config';
import { hussarAxiosRequestUtils, caching } from 'hussar-base';

export default {
  name: 'AppLayout',
  components: {
    Application,
  },
  data() {
    return {
      layoutConf: [],
    };
  },
  mixins: [ResizeMixin],
  computed: {
    hasFrame() {
      return this.$store.getters.hasFrame;
    },
    appId() {
      return this.$store.getters.appId;
    },
    appInfo() {
      return this.$store.getters.appInfo;
    },
    sidebar() {
      return this.$store.state.app.sidebar;
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
      };
    }
  },
  methods: {
    getConfigData() {
      const self = this;
      hussarAxiosRequestUtils.getAction(personalizedConfApi.WithinPersonalizedConfApi.getLayoutConfig).then((res) => {
        if (res.code === 10000) {
          const data = res.data;
          // 设置菜单折叠
          self.$store.dispatch('SetMenuCollapse', data.menu)
          self.layoutConf = data;
          // 设置logo
          if (self.layoutConf.logo) {
            data.logo = '/attachment/showPicture?image=' + data.logo;
          }
          // 设置浏览器标签页标题
          if (self.appId && self.appInfo?.appName) {
            document.getElementById('indexTitle').innerText = self.appInfo.appName;
          } else if (data.sysname) {
            document.getElementById('indexTitle').innerText = self.$xss(data.sysname);
          }
          // 设置浏览器标签页icon
          if (self.layoutConf.relationIcon) {
            const api = process.env.VUE_APP_HUSSAR_DEFAULT_API;
            const relationIcon = api + '/sysBaseConfigFront/showPicture?id=' + self.layoutConf.relationIcon;
            document.getElementById('indexIcon').href = self.$xss(relationIcon);
          }
          // 将框架页logo\名称\类型 存储到vuex中，方便LogoArea等组件使用
          self.$store.commit('SET_LAYOUTLOGO', data.logo);
          self.$store.commit('SET_LAYOUTSYSNAME', data.sysname);
          self.$store.commit('SET_LAYOUTTYPE', data.type);
          caching.session.set('HussarIndexTheme', 'default');
        } else {
          self.$message.error(self.hussar_t({ key: 'common.error', fallbackStr: '请求数据失败！' }));
        }
      }).catch((error) => {
        console.error(error);
      });
    }
  },
  created() {
    this.getConfigData();
  }
};
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "@/styles/index/variables.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  .layout {
    width: 100%;
    height: 100%;
  }
}

//侧边栏收起
.hideSidebar {
  :deep(.application) .hussar-body {
    .sidebar-container {
      width: $base-left-menu-width-min;
    }

    .main-container {
      width: $base-right-content-width-min;
      margin-left: $base-left-menu-width-min;
    }
  }
}

.layout-no-app {
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  .title {
    width: 100%;
    text-align: center;
  }
}

.app-layout.layout {
  :deep(.no-code-app-main) {
    .main-web-container {
      width: calc(100% - 16px);
      height: calc(100% - 16px);
    }
  }
}
</style>
