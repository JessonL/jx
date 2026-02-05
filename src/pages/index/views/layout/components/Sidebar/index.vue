<template>
  <el-scrollbar
    wrap-class="scrollbar-wrapper menus-box left-right-layout-scrollbar"
    class="side-bar-container"
    :class="{ 'is-collapse': isCollapse }"
  >
    <app-changer v-if="ifPaas" :isCollapse="isCollapse" />
    <search-component v-if="!isCollapse" @success="getMenus" :search-list="permission_routers" />
    <el-menu
      :default-active="$route.path"
      :collapse="isCollapse"
      :collapse-transition="false"
      :unique-opened="true"
      mode="vertical"
      :default-openeds="openIndex"
    >
      <sidebar-item
        v-for="route in permissionRouters"
        :key="route.menuId"
        :item="route"
        :base-path="route.path"
        :deep="0"
      />
    </el-menu>
  </el-scrollbar>
</template>

<script>
import { mapGetters } from 'vuex';
import SidebarItem from './SidebarItem/index.vue';
import searchComponent from './SidebarItem/searchComponent.vue';
import { processTree } from '@/utils/getMenuIcon';
import AppChanger from './AppChanger/index.vue';
export default {
  name: 'Sidebar',
  components: {
    SidebarItem,
    searchComponent,
    AppChanger
  },
  computed: {
    ...mapGetters([
      'permission_routers',
      'sidebar',
      'layoutLogo',
      'layoutSysname'
    ]),
    // 侧边栏是否折叠
    isCollapse() {
      return !this.sidebar.opened;
    },
    // 当前框架页配置中激活的框架类型
    layoutConfigActive() {
      return this.$store.state.configIndex.layoutType;
    },
    // 全部路由树处理
    permissionRouters() {
      const routers = this.routerData.filter(route => route.hidden === false);
      processTree(routers);
      return routers;
    },
    // 是否是应用框架
    appId() {
      return this.$store.getters.appId;
    }
  },
  watch: {
    permission_routers: {
      handler(ol) {
        this.$forceUpdate();
        this.routerData = this.permission_routers;
      },
      immediate: true,
      deep: true
    },
    '$route.path': { // 通过监听route,重置菜单高亮状态
      handler(newVal, oldVal) {
        this.activeItem = null;
        // 取消高亮状态
        this.permissionRouters.forEach(item => {
          this.handelUnHeightLight(item);
        });
        // 设置高亮状态,如果path在permissionRouters内则设置高亮状态，否则取消高亮状态
        if (this.activeItem !== null) {
          this.handelHeightLight(this.activeItem);
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    if (!this.appId) { // 门户端查询配置中心是否显示应用切换
      this.$getConfigData('hussar.components.paascomponents').then(res => {
        this.ifPaas = JSON.parse(res);
      });
    }
  },
  mounted() {
    this.routerData = this.permission_routers;
  },
  data() {
    return {
      activeItem: null,
      routerData: [],
      openIndex: [],
      ifPaas: false // 是否显示应用切换组件
    };
  },
  methods: {
    // 切换侧边栏的展开状态
    toggleSideBar() {
      this.$store.dispatch('ToggleSideBar');
    },
    getMenus(list, openIndex, flag) {
      if (flag) {
        this.openIndex = openIndex;
        if (this.openIndex.length === 0) {
          this.$message.warning('无匹配数据');
        }
      } else {
        this.openIndex = [];
      }
      this.routerData = list;
    },
    traverseTree(item, parent = null) {
      if (parent) {
        item.parent = parent;
      }
      item.heightLight = false;
      if (item.children && item.children.length > 0) {
        item.children.forEach(child => {
          this.traverseTree(child, item);
        });
      }
    },
    handelUnHeightLight(item) {
      item.heightLight = false;
      if (item.menuId === this.$route.meta.menuId && item.path === this.$route.path) {
        this.activeItem = item;
      }
      if (item.children && item.children.length > 0) {
        item.children.forEach(child => {
          this.handelUnHeightLight(child);
        });
      }
    },
    handelHeightLight(item) {
      if (item.parent) {
        item.parent.heightLight = true;
        this.handelHeightLight(item.parent);
      }
    }
  }
};
</script>
<style scoped lang="scss">
@import '@/styles/index/variables.scss';
/**
  鼠标悬浮时、菜单激活时颜色 不应写在此组件中，而应写到布局类型LayoutType中，
  因为不同布局类型的菜单颜色不一致
 */
.side-bar-container {
  position: fixed;
  top: 48px;
  bottom: 0;
  left: 0;
  // 页签右键z-index是970，此处比页签大就行
  z-index: 980;
  width: $base-left-menu-width;
  height: 100%;
  overflow: hidden;
  box-shadow: 0 1px 5px 0 #e2e2e2;
  transition: all 0.2s;

  // 菜单折叠
  &.is-collapse {
    width: $base-left-menu-width-min;
    border-right: 0;

    :deep() {
      .el-menu-item,
      .el-submenu__title {
        & > label .svg-icon {
          margin-left: calc(50% - 10px);
        }
        &:hover {
          color: #262626;
          background: #f3f3f3 !important;
        }
      }
      /*菜单折叠时,收起的侧边菜单栏一级菜单*/
      .el-menu.el-menu--collapse {
        border-right: 0;
        width: $base-left-menu-width-min;

        /*末级节点*/
        > a.menu-wrapper {
          .el-menu-item.submenu-title-noDropdown {
            /*覆盖默认style*/
            padding: 0 !important;
            display: flex;
            height: $base-menu-item-height;
            align-items: center;
            justify-content: center;

            .svg-icon {
              margin-right: 0;
            }

            span {
              display: none;
            }
          }
        }

        /*含有下级的一级菜单*/
        .menu-wrapper.el-submenu[deep='0'] {
          display: flex;
          justify-content: center;
          align-items: center;
          height: $base-menu-item-height;

          & > .el-submenu__title {
            /*覆盖默认style*/
            padding: 0 !important;
            width: 100%;
            height: 100%;
            line-height: $base-menu-item-height;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            vertical-align: middle;

            & > span {
              height: 100%;
              display: none;
            }
          }

          .el-menu--inline .svg-icon {
            width: 100%;
            height: 20px;
          }
        }
      }
    }
  }

  :deep() {
    .scrollbar-wrapper {
      /* 解决自定义滚动条 x 轴显示问题 */
      overflow-x: hidden;
      /*底部折叠图标还占一定高度*/
      height: calc(100% - 74px);
    }
    // .menu-wrapper.el-submenu[deep='0'] {
    //   .el-submenu__title > label span {
    //     max-width: 140px;
    //   }
    // }

    .el-submenu.is-opened > .el-submenu__title .el-submenu__icon-arrow {
      transform: rotate(-180deg);
    }

    .el-menu {
      border: 0;
      width: $base-left-menu-width;

      // 末级菜单
      .submenu-title-noDropdown {
        padding-right: 0;
        .el-tooltip span {
          width: unset;
          padding-right: 32px;
          flex: 1;
        }
        &:hover {
          color: #303133!important;
          background-color: #F3f3f3 !important;
        }
      }

      .el-menu-item,
      .el-submenu__title {
        height: 100%;
        overflow: hidden;
        line-height: $base-menu-item-height;
        vertical-align: middle;
        background-color: transparent;
        & > label {
          display: inline-flex;
          align-items: center;

          .svg-icon {
            width: 20px;
            height: 20px;
          }

          span {
            font-weight: 400;
            max-width: 240px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding-left: 6px;
            width: calc(100% - 35px);
          }
        }

        label {
          cursor: pointer;
          font-weight: 400;
          width: 100%;
        }

        i {
          transform: rotate(-90deg);
        }
      }
    }
  }
}

.submenu-title-noDropdown,
.el-submenu__title {
  font-weight: 500;
  font-size: $base-font-size-default;
  height: $base-menu-item-height;
  line-height: $base-menu-item-height;
  letter-spacing: -1px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 30px;
}

//滚动条
:deep(.el-scrollbar__bar).is-vertical {
  width: 0;
}
</style>
<style lang="scss" scoped>
@import '@/styles/index/variables.scss';

/* 以下为 收起侧边栏的二级菜单样式*/
.side-bar-container :deep(.el-menu--vertical) {
  background: $base-color-white;
  border-radius: 2px;

  // .el-menu-item,
  // .el-submenu__title {
  //   & > label span {
  //     width: unset;
  //   }
  // }

  .el-menu.el-menu--popup.el-menu--popup-right-start {
    width: fit-content;
    min-width: unset;
    max-height: 100vh;
    color: #fff;
    margin: 0;
    top: -5px;
    background: $base-color-white !important;

    /*非一级菜单（嵌套菜单）*/
    .menu-wrapper.nest-menu {
      width: fit-content;
      min-width: unset;

      /*末级菜单*/
      .el-menu-item.submenu-title-noDropdown {
        color: $base-menu-color;
        width: auto;
        min-width: unset;
        height: $base-menu-item-height;
        line-height: $base-menu-item-height;
        font-size: $base-font-size-default;
        display: flex;
        align-content: center;
      }

      /*非末级菜单*/
      &.el-submenu {
        width: 100%;
        height: $base-menu-item-height;
        line-height: $base-menu-item-height;
        font-size: $base-font-size-default;

        .el-submenu__title {
          height: 100%;
          display: flex;
          padding-left: 16px;
          justify-content: center;
          align-items: center;

          /*文字*/
          > span {
            height: 100%;
            display: inline-block;
          }

          i {
            width: 14px;
            height: 12px;
            margin-right: -5px;
            margin-top: -5px;
            text-align: center;
            color: $base-menu-icon-color;
          }
        }
      }
    }
  }

  /*末级和非末级公共的样式*/
  .nest-menu.el-submenu > .el-submenu__title,
  .el-menu-item {
    padding: 0 34px 0 16px;
    height: $base-menu-item-height;
    line-height: $base-menu-item-height;
    font-size: $base-font-size-default;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .nest-menu.el-submenu:hover > .el-submenu__title{
    label{
      color: var(--c-themeColor) !important;
    }
    &:hover{
      label{
        color: #262626 !important;
      }
    }
  }

  /*多级菜单取消图标显示*/
  & > .el-menu {
    .svg-icon {
      display: none;
      margin-right: 16px;
    }
  }

  // 嵌套菜单箭头
  .el-submenu {
    i.el-submenu__icon-arrow {
      width: 16px;
      height: 16px;
      margin-top: -5px;
      text-align: center;
      transform: rotate(0deg);
    }

    &.is-opened > .el-submenu__title {
      font-family: inherit;
      //箭头
      i.el-submenu__icon-arrow {
        transform: rotate(0deg);
      }
    }
  }
}
.side-bar-container.is-collapse :deep(.el-menu--vertical){
  .el-menu-item,
  .el-submenu__title {
    & > label span {
      width: unset;
    }
  }
}
:deep(){
  .menu-wrapper.el-submenu[deep='0'] > .el-submenu__title > label span label {
      display: inline-block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
  }
  // .menu-wrapper[deep='0'] > .el-menu-item {
  //   label span {
  //     font-weight: 600;
  //   }
  // }
}
</style>

<style lang="scss" scoped>
@import '@/styles/index/variables.scss';
.side-bar-container{
  :deep() {
    .el-menu {
      .el-menu .unlimited-right-elmenu{
        // width: fit-content;/* 右侧悬浮菜单宽度不固定 */
        // min-width: unset;
        // max-width: 200px;
        width: 160px;/* 右侧悬浮菜单宽度固定 */
        margin-left: 2px;
        //top: -5px;
        box-shadow: 0 1px 5px 0 #e2e2e2;
        border-radius: 2px;
        padding: 5px 0;
        background-color: #fff !important;
      }
      .el-menu .unlimited-right-submenu-first{
        left: 5px;
        // width: fit-content;/* 右侧悬浮菜单宽度不固定 */
        // min-width: unset;
        // max-width: 200px;
        width: 176px;/* 右侧悬浮菜单宽度固定 */
        margin-left: 2px;
        top: 0;
        box-shadow: 0 1px 5px 0 #e2e2e2;
        border-radius: 2px;
        padding: 5px 0;
        background-color: #fff !important;
      }
      .el-menu .unlimited-right-submenu-first::before {
        content: ""; /* 伪元素需要内容属性，即使它是空的 */
        position: absolute; /* 绝对定位相对于.chat-box */
        top: 15px; /* 距离聊天框顶部10px */
        left: -8px; /* 相对于聊天框向左偏移10px（三角形尖端的宽度） */
        width: 0; /* 宽度为0 */
        height: 0; /* 高度为0 */
        border-top: 8px solid transparent; /* 上边框透明 */
        border-bottom: 8px solid transparent; /* 下边框透明 */
        border-right: 8px solid #fff; /* 右边框（即三角形的“底部”）为聊天框的背景色 */
      }
    }
  }
}
</style>
