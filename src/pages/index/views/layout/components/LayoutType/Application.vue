<template>
  <div class="application">
    <div class="hussar-head" v-if="hasFrame">
      <change-app />
      <head-right
        :work-btn-show="false"
        :is-not-inter="false"
      />
    </div>
    <div class="hussar-body">
      <!-- 应用停用 -->
      <app-under-maintenance v-if="appInfo.memberType === MEMBER_TYPE.NORMAL_USER && appInfo.appStatus === APP_STATUS" />
      <!-- 表单详情, 不显示菜单 -->
      <div v-else-if="$route.meta.noMenu" class="main-container-single">
        <app-main class="no-code-app-main" />
      </div>
      <!-- 应用框架 -->
      <div v-else class="main-container" :class="{ 'no-menu' : !hasFrame || !hasMenu}">
        <template v-if="hasFrame && hasMenu">
          <UserIndex
            :toggle-click="toggleSideBar" :is-active="sidebar.opened"
            class="hamburger-container" :class="{'business-hamburger-active':sidebar.opened}"
          />
          <sidebar class="sidebar-container" />
        </template>
        <app-main class="no-code-app-main" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { cloneDeep } from 'lodash';
import { UserIndex } from 'hussar-common';
import { HeadRight } from 'hussar-layout';
import { userApi } from 'hussar-authorization';
import { hussarAxiosRequestUtils } from 'hussar-base';
import { MEMBER_TYPE } from '@hussar/app-core-share';
import { AppUnderMaintenance } from 'hussar-app-view';
import { AppMain, Sidebar } from '@/pages/index/views/layout/components';
import ChangeApp from '@/pages/index/views/layout/components/ChangeApp';
import { APP_STATUS } from '@/utils/Constants';
import { getFilteredMenus } from '@/pages/index/utils/routerRedirect';

export default {
  name: 'Application', // 独立应用布局（零、低应用）
  components: {
    HeadRight,
    AppMain,
    Sidebar,
    ChangeApp,
    UserIndex,
    AppUnderMaintenance
  },
  data() {
    return {
      MEMBER_TYPE,
      APP_STATUS
    };
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'hasFrame',
      'appInfo',
      'permission_routers'
    ]),
    hasMenu() {
      const menus = getFilteredMenus(cloneDeep(this.permission_routers || []));
      return menus?.length > 0;
    }
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('ToggleSideBar');
    },
    // 判断用户是否可修改密码
    isChangePwd() {
      this.setFlag = 0;
      hussarAxiosRequestUtils.getAction(userApi.AuthorityUserApi.forceChangePwd).then(res => {
        if (res.code === 10000) {
          if (res.data.allowChange) {
            const allow = res.data.allowChange === 'YES';
            this.$store.dispatch('changeAllowPwd', allow);
          }
        }
      }).catch(() => {
        console.error(this.$t('navbar.requestFaild'));
      });
    },
  },
  created() {
    this.isChangePwd();
  }
};
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
@import "~@/styles/index/variables.scss";

//侧边栏
:deep(.sidebar-container) {
  background-color: $base-color-white;

  .svg-icon {
    color: $base-color-default;
  }

  .scrollbar-wrapper {
    background: $base-color-white;

    .submenu-title-noDropdown, .el-submenu__title {
      i {
        color: $base-menu-color;
        margin-top: -6px;
      }
    }

    .el-submenu .el-menu-item:hover {
      color: $base-color-default;
    }
  }

}

.no-code-app-main {
  height: 100%;
  background: #f3f3f3;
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

.application {
  height: 100%;
  .hussar-head {
    position: relative;
    z-index: 1;
    height: $base-nav-bar-height;
    overflow: hidden;
    background-color: $base-color-default;
    //顶部
    :deep(.navbar) {
      margin-left: $base-left-menu-width;
      background-color: $base-color-default !important;
      border-bottom: none;
    }
  }

  .hussar-body {
    position: relative;
    display: flex;
    height: $base-body-height;
    background: #f6f7f8;

    .sidebar-container {
      width: $base-left-menu-width;
      height: 100%;
      padding-bottom: 50px;

      :deep(.el-menu) {
        .el-menu-item,
        .el-submenu__title {
          /*鼠标悬浮时、菜单激活时颜色*/
          @include active;
        }
      }

      :deep(.el-menu--vertical) {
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
      :deep(:not(.is-collapse)) {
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
      :deep(.router-link-active) {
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
      //flex: 1;
      width: $base-right-content-width;
      height: 100%;
      margin-left: $base-left-menu-width;

      &.no-menu {
        margin: 0 !important;
        width: 100% !important;
        height: 100%;
      }
    }

    .main-container-single {
      width: 100%;
      height: 100%;
    }
  }

  //左下角收放键
  .hamburger-container {
    position: fixed;
    bottom: 18px;
    left: 17.5px;
    // 左侧菜单z-index为980.要高于这个值
    z-index: 990;

    &.business-hamburger-active {
      transform: rotateY(180deg);
      left: 30px;
    }

    :deep(.hamburger).visibility {
      fill: #bfbfbf;
    }
  }
  :deep(.head-style-right-box) {
    .changeLan{
      .el-dropdown-link {
      color: #fff !important;
    }
    }
  }
}
.app-layout {
  &.no-frame {
    .application {
      .hussar-body {
        height: 100%;
        width: 100%;
        .main-container {
          width: 100%;
          margin-left: 0;
        }
      }
    }
  }
}
</style>
