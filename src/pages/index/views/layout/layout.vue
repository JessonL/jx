<template>
  <div :class="classObj" class="app-wrapper">
    <advertising-banner v-model="bannerShow" />
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <div class="layout" v-if="layoutConf.type === '0'">
      <chang-zi />
    </div>
    <div class="layout" v-if="layoutConf.type === '1'">
      <left-right />
    </div>
    <div class="layout" v-if="layoutConf.type === '2'">
      <upper-bottom />
    </div>
    <!-- <message-dialog /> -->
  </div>
</template>

<script>
import AdvertisingBanner from '@/pages/index/views/layout/components/AdvertisingBanner/index';
import ChangZi from '@/pages/index/views/layout/components/LayoutType/ChangZi';
import LeftRight from '@/pages/index/views/layout/components/LayoutType/LeftRight';
import UpperBottom from '@/pages/index/views/layout/components/LayoutType/UpperBottom';
import ResizeMixin from '@/pages/index/views/layout/mixin/ResizeHandler';
import { baseComponentImport } from '@/pages/index/utils/parseModule';
import { personalizedConfApi } from 'hussar-config';
import { hussarAxiosRequestUtils, caching } from 'hussar-base';
// import { MessageDialog } from 'hussar-personal-matters';

export default {
  name: 'Layout',
  components: {
    ChangZi,
    LeftRight,
    UpperBottom,
    AdvertisingBanner
  },
  provide() {
    return {
      layout: 'index' // 提供给零代码区分门户和应用框架
    };
  },
  data() {
    return {
      layoutConf: [],
      bannerShow: false
    };
  },
  mixins: [ResizeMixin],
  computed: {
    // refreshTime() {
    //   return this.$store.state.user.refreshTime
    // },
    sidebar() {
      return this.$store.state.app.sidebar;
    },
    language() {
      return this.$store.getters.language;
    },
    device() {
      return this.$store.state.app.device;
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile',
        banner: this.bannerShow
      };
    }
  },
  methods: {
    handleClickOutside() {
      this.$store.dispatch('CloseSideBar', { withoutAnimation: false });
    },
    toggleSideBar() {
      this.$store.dispatch('ToggleSideBar');
    },
    getConfigData() {
      const self = this;
      hussarAxiosRequestUtils.getAction(personalizedConfApi.WithinPersonalizedConfApi.getLayoutConfig).then((res) => {
        if (res.code === 10000) {
          const data = res.data;
          self.layoutConf = data;
          // 设置菜单折叠
          self.$store.dispatch('SetMenuCollapse', data.menu);
          // 设置logo
          if (self.layoutConf.logo) {
            data.logo = '/attachment/showPicture?image=' + data.logo;
          }
          // 设置浏览器标签页标题
          if (data.sysname) {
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
  },
  beforeCreate() {
    // baseComponentImport();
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

  .drawer-bg {
    background: #000;
    opacity: 0.3;
    width: 100%;
    top: 0;
    height: 100%;
    position: absolute;
    z-index: 99;
  }

  .layout {
    width: 100%;
    height: 100%;
  }

  &.banner {
    // 存在横幅时 layout 的高度
    .layout {
      height: $base-body-banner-height;

      // 存在横幅时侧边菜单距离顶部的高度
      :deep(.side-bar-container) {
        top: calc(#{$base-nav-bar-height} + #{$base-banner-height});
      }
    }
  }
}

//侧边栏收起
.hideSidebar {
  :deep(.changzi) .hussar-body {
    .sidebar-container {
      width: $base-left-menu-width-min;
    }

    .main-container {
      width: $base-right-content-width-min;
      margin-left: $base-left-menu-width-min;
    }
  }

  //左右布局
  :deep(.left-right) {
    > .left {
      width: $base-left-menu-width-min;
      background: $base-color-default url("~@/assets/img/index/business/layout/hide-sidebg.png") no-repeat;
      background-size: 100% 100%;

      .sidebar-container {
        width: $base-left-menu-width-min;
      }
    }

    > .right {
      width: $base-right-content-width-min;
      margin-left: $base-left-menu-width-min;
    }
  }

  :deep(.left-right) .logo-area1 {
    width: 54px !important;

    img {
      margin: 0 5px;
    }
  }
}
</style>

<style lang="scss" scoped>
.app-wrapper {
  :deep(.changzi) {
    /** 炫富高亮路径文字*/
    .nest-menu.el-submenu.is-opened.unlimited-level2-submenu {
      //color: var(--c-themeColor) !important;
      //background-color: #fff!important;
      .el-submenu__title > label span {
        //color: var(--c-themeColor) !important;
      }
    }
    .hussar-body {
      .sidebar-container .nest-menu.el-submenu.unlimited-level2-submenu > .el-submenu__title {
        padding-left: 60px!important;
        &:hover {
          color: #303133;
        }
      }
      .sidebar-container .nest-menu.el-submenu.unlimited-level2-submenu:hover {
        .el-submenu__title{
          label,span{
            color: var(--c-themeColor) !important;
          }
          background-color: #fff !important;
        }
        .el-submenu__title:hover{
          label,span{
            color: #303133 !important;
          }
          background-color: #F6F7F9 !important;
        }
      }
      .sidebar-container .nest-menu.el-submenu.unlimited-level2-submenu:hover > .el-submenu__title label span{
        //color: #303133;
      }
      .sidebar-container .el-menu-item.is-active.unlimited-menu-item label span{
        color: var(--c-themeColor) !important;
      }
      .sidebar-container .router-link-active .el-menu-item.unlimited-menu-item:before {
        content: "";
        width: 3px;
        height: 40px;
        background-color: #ffffff;
        left: 0;
        position: absolute;
        display: none;
      }
    }
    /**悬浮菜单选中父级样式补充 */
    .sidebar-container .nest-menu .unlimited-pass2-submenu:hover > .el-submenu__title {
      background: #fff;
    }
    .sidebar-container .nest-menu .unlimited-pass2-submenu.unlimited-pass2-submenu-active > .el-submenu__title label span{
      color: var(--c-themeColor) !important;
    }
    .sidebar-container .nest-menu .unlimited-pass2-submenu.unlimited-pass2-submenu-active > .el-submenu__title .el-submenu__icon-arrow{
      color: var(--c-themeColor) !important;
    }
    .sidebar-container .nest-menu .unlimited-level2-submenu.unlimited-level2-submenu-active > .el-submenu__title label span{
      color: var(--c-themeColor) !important;
    }
    .sidebar-container .nest-menu .unlimited-pass2-submenu > .el-submenu__title:hover{
      background-color: #f3f3f3;
      label,span,.el-submenu__icon-arrow{
        color: #262626 !important;
      }
    }
  }

  :deep(.left-right) {
    .nest-menu.el-submenu.is-opened.unlimited-level2-submenu {
      color: var(--c-themeColor) !important
    }
    .sidebar-container .nest-menu.el-submenu.unlimited-level2-submenu:hover {
      color: #FFFFFFB3 !important;
      background-color: var(--c-themeColor) !important;
    }
    .sidebar-container .nest-menu.el-submenu.unlimited-level2-submenu:hover > .el-submenu__title label span{
      color: #FFFFFFB3;
      background-color: var(--c-themeColor) !important;
    }
    .unlimited-right-submenu .menu-wrapper.nest-menu.router-link-active .el-menu-item.is-active:before {
      display: none;
    }
    .unlimited-right-submenu .menu-wrapper.nest-menu.router-link-active .el-menu-item.is-active.unlimited-menu-item label span{
      color: var(--c-themeColor) !important;
    }
    /**悬浮菜单选中父级样式补充 */
    .sidebar-container .nest-menu .unlimited-pass2-submenu.unlimited-pass2-submenu-active > .el-submenu__title label span{
      color: var(--c-themeColor) !important;
    }
    .sidebar-container .nest-menu .unlimited-pass2-submenu.unlimited-pass2-submenu-active > .el-submenu__title .el-submenu__icon-arrow{
      color: var(--c-themeColor) !important
    }
    .sidebar-container .nest-menu .unlimited-level2-submenu.unlimited-level2-submenu-active > .el-submenu__title label span{
      color: #ffffff !important;
    }
    .sidebar-container .nest-menu .unlimited-level2-submenu.unlimited-level2-submenu-active > .el-submenu__title{
      background-color: none !important;
    }
    .sidebar-container .nest-menu .unlimited-level2-submenu.unlimited-level2-submenu-active > .el-submenu__title .svg-icon {
      color: #ffffff !important;
    }
  }

  :deep(.sidebar-container) {
    .nest-menu {
      .unlimited-pass2-submenu > .el-submenu__title {
        background-color: #fff;
      }
      .unlimited-pass2-submenu > .el-submenu__title .el-submenu__icon-arrow {
        display: block;
      }
      .unlimited-pass2-submenu > .el-submenu__title > label span{
        color: #303133
      }
      .unlimited-pass2-submenu .el-submenu__title .el-submenu__icon-arrow {
        color: #303133 !important
      }
      .unlimited-pass2-submenu > .el-submenu__title:hover {
        //background-color: #f6f8fb !important;
      }
      .unlimited-pass2-submenu > .el-submenu__title:hover label span{
        color: #303133 !important;
      }
      .unlimited-level2-submenu > .el-submenu__title .el-submenu__icon-arrow {
        display: none;
        transform: rotate(0deg);
      }
      .unlimited-menu-item {
        width: 100%;
        background-color: #ffffff !important;
      }
      .unlimited-menu-item > label{
        //color: #303133
      }
      .unlimited-menu-item:hover {
        background-color: #f6f8fb !important;
      }
      .unlimited-menu-item:hover label span{
        color: #303133
      }

    }

    .nest-menu.el-submenu.is-opened.unlimited-pass2-submenu > .el-submenu__title > label span{
      color: var(--c-themeColor) !important
    }
  }

}
</style>
