<template>
  <el-submenu
    ref="subMenu"
    :popper-append-to-body="false"
    :index="onlyOneChild.menuId"
    :show-timeout="100"
    :hide-timeout="200"
    :deep="deep"
    :class="handelSubClass('1')"
  >
    <template slot="title">
      <label v-if="isSidebarOpened" @mouseover="selectStyle(item, deep,$event)">
        <svg-icon :class="{'svg-display':deep > 2 && item.unlimitIsShowIcon}" :icon-class="getMenuIcon(item.meta.icon,deep)" />
        <span class="text-label" :class="handelSubClass('2')" v-if="item.meta&&item.meta.title" slot="title">
          <el-tooltip
            :open-delay="500"
            class="item"
            effect="dark"
            :disabled="!tooltipShow"
            :enterable="false"
            :visible-arrow="true"
            popper-class="el-prompt el-prompt-position"
          >
            <div slot="content" class="el-title">{{ item.meta.title }}</div>
            <label class="outline" :class="handelSubClass('3')">
              {{ item.meta.title }}
            </label>
          </el-tooltip>
        </span>
        <i v-if="deep===2" class="el-icon-arrow-right level2-more-right"></i>
      </label>
      <label v-else>
        <svg-icon :icon-class="getMenuIcon(item.meta.icon,deep)" />
        <span v-if="item.meta&&item.meta.title" slot="title">
          <el-tooltip
            :open-delay="600"
            class="item"
            effect="dark"
            :enterable="false"
            :visible-arrow="true"
            popper-class="el-prompt el-prompt-position"
          >
            <div slot="content" class="el-title">{{ item.meta.title }}</div>
            <label class="outline">{{ item.meta.title }}</label>
          </el-tooltip>
        </span>
      </label>
      <!-- <i class="el-icon-arrow-right custom-icon"></i> -->
    </template>
    <!--    有子菜单且-->
    <!-- eslint-disable-next-line vue/no-useless-template-attributes -->
    <template class="side-bar-container" v-if="unlimitedMenuOpen && isSidebarOpened && deep >= 1">
      <el-menu
        :default-active="$route.path"
        :collapse="isCollapse"
        :collapse-transition="false"
        :unique-opened="true"
        @select="handleSelect"
        mode="vertical"
        :class="deep > 2?'unlimited-right-elmenu':deep === 2?'unlimited-right-submenu unlimited-right-submenu-first':''"
        v-show="deep > 1 ? unlimitedMenuCollapse : true"
      >
        <sidebar-item
          v-for="child in item.children"
          :is-nest="true"
          :item="child"
          :deep="deep + 1"
          :key="child.menuId"
          :base-path="resolvePath(child.path)"
          class="nest-menu"
        />
      </el-menu>
    </template>
    <!-- 下级菜单   -->
    <template v-else>
      <sidebar-item
        v-for="child in item.children"
        :is-nest="true"
        :item="child"
        :deep="deep + 1"
        :key="child.menuId"
        :base-path="resolvePath(child.path)"
        class="nest-menu"
      />
    </template>
  </el-submenu>
</template>

<script>
import { validate } from 'hussar-base';
import path from 'path';
import { getMenuIcon } from '@/utils/getMenuIcon';

export default {
  name: 'JxdSubMenu',
  components: {
    // 多次调用的组件使用import引入，可以让name不和父组件冲突
    SidebarItem: () => import('./index.vue')
  },
  props: {
    onlyOneChild: {
      type: Object,
      default() {
        return null;
      }
    },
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
    },
    tooltipShow: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    unlimitedMenuCollapse() {
      return this.$store.state.app.unlimitedMenuCollapse;
    },
    isSidebarOpened() {
      return this.$store.state.app.sidebar.opened;
    },
    unlimitedMenuOpen() {
      if (window.unlimitedMenuOpen === 'yes') {
        return true;
      } else {
        return false;
      }
    }
  },
  data() {
    return {
      isCollapse: true
    };
  },
  methods: {
    getMenuIcon,
    resolvePath(routePath) {
      //  /^(https?:|mailto:|tel:)/.test(path)
      if (validate.isExternal(routePath)) {
        if (routePath.indexOf('hussarBpm') !== -1) {
          return '';
        } else {
          return routePath;
        }
      }
      // 若是内部链接，拼接上一级菜单的path
      return path.resolve(this.basePath, routePath);
    },
    selectStyle(item, deep, $event) {
      this.$store.dispatch('setCollapse', true);
      this.$emit('emitSelectStyle', {
        item,
        deep,
        $event
      }
      );
    },
    handelSubClass(e) {
      if (!this.unlimitedMenuOpen || !this.isSidebarOpened) {
        return '';
      }
      if (e === '1') {
        if (this.deep === 2) {
          return { 'unlimited-level2-submenu': true, 'unlimited-level2-submenu-active': this.item.heightLight };
        } else if (this.deep > 2) {
          return {
            'unlimited-pass2-submenu': true,
            'unlimited-pass2-submenu-active': this.item.heightLight
          };
        } else {
          return '';
        }
      }
      if (e === '2') {
        if (this.deep >= 2) {
          return 'unlimited-level2-label';
        }
      }
      if (e === '3') {
        if (this.deep === 2) {
          return 'unlimited-level2-sublabel';
        } else if (this.deep > 2) {
          if (!this.item.unlimitIsShowIcon) {
            return 'unlimited-pass2-sublabel unlimit-meta-title unlimit-meta-title2';
          } else {
            return 'unlimited-pass2-sublabel unlimit-meta-title';
          }
        } else {
          return '';
        }
      }
    },
    handleSelect(key, keyPath) {
      this.$store.dispatch('setCollapse', false);
      this.$forceUpdate();
    }
  }
};
</script>

<style lang="scss" scoped>
@import '@/styles/index/variables.scss';
.nest-menu .el-submenu .is-opened .unlimited-level2-submenu > .el-submenu__title > label span {
  color: var(--c-themeColor);
}
/*tooltip悬浮时标题大小*/
.el-title {
  margin-top: 0;
  font-weight: 500;
}
.svg-display{
  display: block !important;
  margin-right: -20px !important;
  position: relative;
  left: -12px;
}
.unlimit-meta-title{
  position: relative;
  left: 14px;
  // width: calc(100% + 6px) !important;
}
.level2-more-right{
  margin-top: 0 !important;
  transform: rotate(0deg) !important;
  width: 12px !important;
  height: 12px;
  font-size: 12px;
}
 .unlimited-level2-sublabel{
  width: calc(100% - 20px) !important;
  padding-left: 6px;
  // padding-right: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.unlimited-pass2-sublabel{
  max-width: 120px;
  // padding-left: 15px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.unlimited-level2-submenu{
  //padding-left: 40px;
}
.unlimited-pass2-submenu.unlimited-pass2-submenu-active{
  background-color: #f6f8fb !important;
  label span:first-child {
    color: var(--c-themeColor) !important;
  }
}
.unlimit-meta-title2{
  position: relative !important;
  left: -6px !important;
}
.unlimited-level2-label {
  visibility: visible !important;
  display: contents !important
}
</style>
<style>
.el-submenu .el-submenu__title .el-submenu__icon-arrow {
  display: block;
}
.el-tooltip__popper.is-dark {
  padding: 8px;
  max-width: 220px;
}
</style>
