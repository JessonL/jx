<template>
  <app-link
    :to="resolvePath(onlyOneChild.path)"
    :external-url="onlyOneChild.openMode"
    :only-one-child="onlyOneChild"
    :deep="deep"
  >
    <el-menu-item
      :index="onlyOneChild.path"
      :class="{'submenu-title-noDropdown':!isNest,'unlimited-menu-item':unlimitedMenuOpen && isSidebarOpened && deep>2}"
      @click.native="clickMenu(onlyOneChild,item.openMode)"
    >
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
        <label @mouseover="selectStyle(item,deep, $event)" class="box outline" :class="!unlimitedMenuOpen?'':!isSidebarOpened ?'': deep === 2 ? 'unlimited-menu-item-label':deep > 2?'unlimited-pass2-sublabel unlimit-meta-title':''">
          <item :deep="deep" :meta="Object.assign({},item.meta,onlyOneChild.meta)" :is-sidebar-opened="isSidebarOpened" :unlimit-is-show-icon="item.unlimitIsShowIcon" />
        </label>
      </el-tooltip>
    </el-menu-item>
  </app-link>
</template>
<script>
import AppLink from './AppLink';
import Item from './MenuItem';
import { validate, hussarAxiosRequestUtils, userUtils } from 'hussar-base';
import { caching } from 'hussar-utils';
import path from 'path';

export default {
  name: 'MenuItemLastChild',
  components: {
    Item,
    AppLink
  },
  props: {
    onlyOneChild: {
      type: Object,
      default() {
        return null;
      }
    },
    deep: {
      type: Number,
      required: true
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
    tooltipShow: {
      type: Boolean,
      default: false
    }
  },
  computed: {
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
  methods: {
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
    clickMenu(value, openMode) {
      console.log(caching.local.get('audit'))
      if (caching.local.get('audit')) {
        const param = {
          accessTime: this.$moment(new Date()).format('yyyy-MM-DD HH:mm:ss'),
          menuName: this.$el.innerText,
          userName: userUtils.getUserName()
        };
        hussarAxiosRequestUtils.postAction('/accessAuditLog/addAccessAuditLog', param);
      }
      this.$emit('emitClickMenu', {
        value,
        openMode
      });
    },
    selectStyle(item, deep, $event) {
      this.$emit('emitSelectStyle', {
        item,
        deep,
        $event
      }
      );
    }
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/index/variables.scss";
/*注意保存时没有重新编译！！！*/

/*tooltip悬浮时标题大小*/
.el-title {
  margin-top: 0;
  font-weight: 500;
}
.unlimited-menu-item-label{
  padding-left: 40px;
}
.unlimited-menu-item{
  width: fit-content;
  min-width: unset;
  max-width: 200px;
  padding: 0 8px 0 22px !important;
  // min-width: 154px;
}
.unlimited-pass2-sublabel{
  span{
    color: #303133;
    padding-left: 0 !important;
  }
}
.unlimit-meta-title{
    position: relative;
    left: -12px;
}
</style>
<style>
.el-tooltip__popper.is-dark {
  padding: 8px;
  max-width: 220px;
}
</style>
