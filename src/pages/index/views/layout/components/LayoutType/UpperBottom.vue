<template>
  <div class="upperBottom">
    <div class="hussar-head">
      <logo-area />
      <head-style />
    </div>
    <div class="hussar-body">
      <!--      <UserIndex :toggle-click="toggleSideBar" :is-active="sidebar.opened"-->
      <!--                 class="hamburger-container" :class="{'business-hamburger-active':sidebar.opened}"-->
      <!--      />-->
      <!--      <sidebar class="sidebar-container" />-->
      <div id="upbo-main-container" class="main-container">
        <breadcrumb @upDataClass="upDataClass" />
        <app-main style="overflow: inherit" />
      </div>
    </div>
  </div>
</template>

<script>
import { HeadStyle, AppMain } from '@/pages/index/views/layout/components';
import LogoArea from '@/pages/index/views/layout/components/LogoArea';
import { mapGetters } from 'vuex';
import breadcrumb from '../TagsView/breadcrumb.vue';

export default {
  name: 'UpperBottom',
  components: {
    AppMain,
    HeadStyle,
    LogoArea,
    breadcrumb
  },
  computed: {
    ...mapGetters([
      'sidebar'
    ])
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('ToggleSideBar');
    },
    // 手动修改框架宽度然后复原，以触发vue-grid-layout的自动更新,解决上下框架布局错乱问题
    upDataClass() {
      const element = document?.getElementById('upbo-main-container') || null;
      if (element) {
        element.style.setProperty('width', '99%', 'important');
        setTimeout(() => {
          element.removeAttribute('style');
        }, 100);
      }
    }
  }
};
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
@import "~@/styles/index/variables.scss";

//@media screen and (min-width: 1680px) {
//  .app-main {
//    height: 836px;
//    width: calc(100% - 256px);
//  }
//}
//@media screen and (max-width: 1680px) {
//  .app-main {
//    height: 836px;
//    width: 1664px;
//  }
//}

//侧边栏
::v-deep .sidebar-container {
  background-color: $base-color-white;

  .svg-icon {
    color: $base-color-default;
  }

  .scrollbar-wrapper {
    background: $base-color-white;

    .submenu-title-noDropdown, .el-submenu__title {
      i {
        color: $base-menu-icon-color;
      }
    }

    .el-submenu .el-menu-item:hover {
      color: $base-color-default;
    }
  }

}
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
@import "@/styles/index/variables.scss";

@mixin active {
  &:hover {
    color: $base-menu-color-hover;
    background-color: $base-menu-background-hover !important;
  }

  &.is-active {
    color: $base-menu-color-active;
    background-color: $base-menu-background-active !important;
  }
}

.upperBottom {
  height: 100%;
  .hussar-head {
    position: relative;
    z-index: 1;
    height: $base-nav-bar-height;
    overflow: hidden;
    background-color: $base-color-default;
    //顶部
    ::v-deep .navbar {
      margin-left: $base-left-menu-width;
      background-color: $base-color-default !important;
      border-bottom: none;
    }
  }

  .hussar-body {
    position: relative;
    //display: flex;
    height: $base-body-height;
    background: #f3f3f3;
    overflow: auto;
    .sidebar-container {
      width: $base-left-menu-width;
      height: calc(100% -  74px);

      ::v-deep .el-menu {
        .el-menu-item,
        .el-submenu__title {
          /*鼠标悬浮时、菜单激活时颜色*/
          @include active;
        }
      }

      &.is-collapse {
        /*菜单折叠时,收起的侧边菜单栏一级菜单*/
        ::v-deep .el-menu.el-menu--collapse {

        }
      }

      ::v-deep .el-menu--vertical {
        /*收起侧边栏的二级菜单样式*/
        .el-menu.el-menu--popup.el-menu--popup-right-start {
          /*末级菜单*/
          .el-menu-item.submenu-title-noDropdown{
            @include active;
          }
          /*非末级菜单*/
          &.el-submenu {
            @include active;
          }
        }
      }
      ::v-deep :not(.is-collapse) {
        .menu-wrapper {

          &.el-submenu {

            .el-menu.el-menu--inline {
              .el-menu-item {
                background-color: #f6f8fb !important;
              }

              .menu-wrapper.nest-menu.el-submenu {
                background-color: #f6f8fb !important;
              }
            }

          }
        }
      }

      //选中项白条
      ::v-deep .router-link-active {
        .el-menu-item:before {
          content: '';
          width: 3px;
          height: $base-menu-item-height;
          background-color: $base-color-default;
          left: 0;
          position: absolute;
        }
      }
    }

    .main-container {
      width: 100% !important;
      //height: calc(100vh - 48px);
      padding: 16px 128px 22px 128px;
      margin-left: 0!important;
      height: 100%;
      //::-webkit-scrollbar{
      //  display:none;
      //}
    }
  }

  //左下角收放键
  .hamburger-container {
    position: fixed;
    bottom: 18px;
    left: 17.5px;
    z-index: 999;

    &.business-hamburger-active {
      transform: rotateY(180deg);
      left: 30px;
    }

    ::v-deep .hamburger.visibility {
      fill: #bfbfbf;
    }
  }
}
@media screen and (max-width: 1440px) {
  .changzi .hussar-body .main-container {
    margin: 16px auto 0 !important;
    width: 1300px !important;
    padding: 0 !important;
    .app-main{
      overflow: initial;
    }
  }
}
@media screen and (max-width: 1200px) {
  .changzi .hussar-body .main-container {
    margin: 16px 0 0 !important;
    width: 1300px !important;
    padding: 0 !important;
    .app-main{
      overflow: auto;
    }
  }
}

::v-deep .el-breadcrumb__inner.is-link, .el-breadcrumb__inner a {
  font-weight: 400;
  text-decoration: none;
  transition: color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  color: #4E5969;
}
::v-deep .el-breadcrumb__inner {
  cursor: pointer;
}
</style>
