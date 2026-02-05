<template>
  <component
    :is="menuComponent"
    class="menu-wrapper"
    v-if="!item.hidden"
    :item="item"
    :deep="deep"
    :tooltip-show="tooltipShow"
    :base-path="basePath"
    :only-one-child="onlyOneChild"
    @emitSelectStyle="emitSelectStyle"
    @emitClickMenu="emitClickMenu"
  />
</template>

<script>
import { validate } from 'hussar-base';
import { OPEN_MODE_EXTERNAL, STRATEGY_EXTERNAL_LINK } from '@/utils/Constants';
import MenuItemLastChild from './MenuItemLastChild';
import SubMenu from './SubMenu';
import { emitDelPageCache } from '@/qiankun/main/tabCacheHelper';
const defaultSettings = require('@/config/settings');

export default {
  name: 'SidebarItem',
  components: {
    SubMenu,
    MenuItemLastChild
  },
  props: {
    // route object
    item: {
      type: Object,
      required: true
    },
    isNest: {
      type: Boolean,
      default: false
    },
    // 上边所有级菜单的path拼接
    basePath: {
      type: String,
      default: ''
    },
    deep: {
      type: Number,
      default: 0
    }
  },
  data() {
    // TODO: refactor with render function
    this.onlyOneChild = null;
    return {
      tooltipShow: false
    };
  },
  computed: {
    menuComponent() {
      if (
        this.hasOneShowingChild(this.item.children, this.item) && (!this.onlyOneChild.children || this.onlyOneChild.noShowingChildren) && !this.item.alwaysShow
      ) {
        return 'MenuItemLastChild';
      } else {
        return 'SubMenu';
      }
    },
    isSidebarOpened() {
      return this.$store.state.app.sidebar.opened;
    },
    visitedViews() {
      return this.$store.state.tagsView.visitedViews;
    }
  },
  methods: {
    emitClickMenu({
      value,
      openMode
    }) {
      this.clickMenu(value, openMode);
    },
    clickMenu(value, openMode) {
      const self = this;
      if (openMode === OPEN_MODE_EXTERNAL && value.strategy !== STRATEGY_EXTERNAL_LINK && !validate.isExternal(value.path)) {
        const url = self.$xss(`#${value.path}`);
        window.open(url);
      }
      // todo 从菜单打开的页面一定要清除 子应用该页面缓存
      emitDelPageCache({ curPath: value.path });

      const index = this.visitedViews.findIndex(item => item.path === value.path);
      // (defaultSettings.tagsViewLengthMax - 1): this.visitedViews中还没有新增加的页签,所有在限制页签的个数上需要减去1
      if (index === -1 && this.visitedViews.length > (defaultSettings.tagsViewLengthMax - 1)) {
        const prompt = this.hussar_t({ key: 'navbar.currentOpenPage1', fallbackStr: '当前打开页面超过' }) +
          defaultSettings.tagsViewLengthMax +
          this.hussar_t({ key: 'navbar.currentOpenPage2', fallbackStr: '个，建议关闭不常用页面' });
        this.$message.warning(prompt);
      }
    },
    hasOneShowingChild(children = [], parent) {
      const showingChildren = children.filter(item => {
        if (item.hidden) {
          return false;
        } else {
          // Temp set(will be used if only has one showing child)
          this.onlyOneChild = item;
          return true;
        }
      });

      // When there is only one child router, the child router is displayed by default
      if (showingChildren.length === 1) {
        // 只有一个子节点的菜单栏
        return false;
      }

      // Show parent if there are no child router to display
      if (showingChildren.length === 0) {
        this.onlyOneChild = {
          ...parent,
          path: parent.path,
          noShowingChildren: true
        };
        return true;
      }

      return false;
    },
    emitSelectStyle({
      item,
      deep,
      $event
    }) {
      this.selectStyle(item, deep, $event);
    },
    selectStyle(item, deep, mouseover) {
      const width = mouseover.currentTarget.parentElement.clientWidth;
      const labelWidth = mouseover.currentTarget.offsetWidth; // 内容宽度
      const left = mouseover.currentTarget.parentElement.style.paddingLeft;
      const limitWidth = width - parseInt(left) - 34; // 固定宽度
      // 创建临时span获取内容宽度
      // const tempSpan = document.createElement('span');
      // tempSpan.textContent = item.meta.title;
      // document.body.appendChild(tempSpan);
      // const spanWidth = tempSpan.offsetWidth;
      // document.body.removeChild(tempSpan);

      // 创建离屏canvas获取内容宽度
      const text = item.meta.title;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      context.font = '14px Arial';
      const spanWidth = context.measureText(text).width;

      // 根据层级，判断内容固定宽度（deep>2时为悬浮菜单）
      const fixedBoxWidth = deep > 2 ? labelWidth + 14 : limitWidth;
      // labelWidth > <= limitWidth

      if ((spanWidth > fixedBoxWidth) && this.isSidebarOpened) {
        this.tooltipShow = true;
        this.$forceUpdate();
      }
      if ((spanWidth <= fixedBoxWidth) && this.isSidebarOpened) {
        this.tooltipShow = false;
        this.$forceUpdate();
      }

      if (!this.isSidebarOpened) {
        this.tooltipShow = true;
        this.$forceUpdate();
      }
    }
  }
};
</script>
<style scoped lang="scss">
.menu-wrapper:deep(.el-menu--vertical) {
  background: #fff;
  border-radius: 2px;
}

.menu-wrapper {
  .outline {
    outline: none;
  }

  .text-label {
    position: relative;
  }
  .nest-menu .el-submenu .is-opened .unlimited-level2-submenu > .el-submenu__title > label span {
    color: var(--c-themeColor);
  }
}
</style>

