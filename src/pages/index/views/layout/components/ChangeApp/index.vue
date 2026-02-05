<template>
  <div style="height: 48px; float: left; background: transparent">
    <el-tooltip
      effect="light"
      :enterable="false"
      :content="
        hussar_t({
          key: 'open_app_list',
          fallbackStr: '打开应用列表',
        })
      "
      placement="bottom"
      popper-class="head-style-left-tooltip"
    >
      <div
        class="head-style-left"
        @click="openAppDrawer"
      >
        <h-icon
          :width="24"
          :height="24"
          class="left-icon is-hover"
          color="#fff"
          :data="require('@hussar/icon-common/data/app-container-zhankai.json')"
        />
        <h-icon
          :width="24"
          :height="24"
          class="left-icon is-default"
          color="#fff"
          :data="require('@hussar/icon-common/data/app-container-liebiao.json')"
        />
        <now-application class="apply-container" />
      </div>
    </el-tooltip>
    <!--更改应用的抽屉-->
    <change-app-drawer
      :custom-url="customUrl"
      ref="changeApplicationDrawerRef"
    />
  </div>
</template>

<script>
import { HIcon } from '@hussar/icon-common';
import { hussar_config_brand } from '@hussar/plugin-config-brand';
import NowApplication from '../NowApplication';
import ChangeAppDrawer from './ChangeAppDrawer.vue';

export default {
  name: 'ChangeApp', // 切换应用
  data() {
    return {
      showDrawer: false
    };
  },
  computed: {
    customUrl() {
      return hussar_config_brand({ key: 'portalUrl' });
    }
  },
  components: {
    HIcon,
    NowApplication,
    ChangeAppDrawer
  },
  methods: {
    openAppDrawer() {
      this.$refs.changeApplicationDrawerRef.openDrawer();
    }
  },
  mounted() {
  }
};
</script>

<style scoped lang="scss">
.head-style-left {
  height: 100%;
  float: left;
  background: transparent;
  display: flex;
  align-items: center;
  position: relative;

  .left-icon {
    margin: 0 0 0 24px;
    fill: currentColor;
    color: #fff;

    &.is-hover {
      display: none;
    }
  }

  &::before {
    content: '';
    width: calc(100% - 8px);
    height: calc(100% - 12px);
    position: absolute;
    top: 6px;
    left: 16px;
    border-radius: 6px;
    background: #ffffff40;
    display: none;
    cursor: pointer;
  }

  &:hover {
    &::before {
      display: unset;
    }

    .left-icon {
      &.is-default {
        display: none;
      }

      &.is-hover {
        display: unset;
      }
    }
  }
}
</style>
<style lang="scss">
.head-style-left-tooltip {
  border: none !important;
  border-radius: 2px;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 9px 28px 8px rgba(0, 0, 0, 0.05);
  padding: 4px 8px;
  font-size: 14px;
  color: #262626;

  &[x-placement^='bottom'] {
    margin-top: 0;
  }

  .popper__arrow {
    border: 0;
  }
}
</style>
