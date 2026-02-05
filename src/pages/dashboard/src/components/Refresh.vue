<template>
  <div v-tippy="{ theme: 'j-light' }">
    <div class="_refresh">
      <div class="_refresh-head">
        <span class="_refresh-head-block"></span>
        <span class="_refresh-head-text">自动刷新</span>
        <el-switch
          v-model="curRefreshConfig.isRefresh"
          active-color="#348FE0"
          inactive-color="#969696"
          :width="18"
          @change="changeRefresh"
        ></el-switch>
      </div>
      <span class="_refresh-tip">开启后，按照一定时间间隔自动刷新数据看板图表。</span>
      <div
        class="_refresh-body"
        v-if="curRefreshConfig.isRefresh"
      >
        <span class="_refresh-body-text">刷新间隔</span>
        <el-select
          v-model="curRefreshConfig.intervalTime"
          popper-class="_select-setter-dropdown"
          @change="changeIntervalTime"
        >
          <el-option
            v-for="item in intervalTimeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue';
import { TippyDirective } from '@hussar/components/lib/components/tippy/';

const vTippy = TippyDirective;

// 是否修改过
const isChanged = ref(false);

// 当前自动刷新配置
const curRefreshConfig = ref({
  isRefresh: false,
  intervalTime: null,
});

const intervalTimeOptions = ref([
  { value: 1, label: '1分钟' },
  { value: 3, label: '3分钟' },
  { value: 5, label: '5分钟' },
  { value: 10, label: '10分钟' },
  { value: 15, label: '15分钟' },
  { value: 30, label: '30分钟' },
  { value: 60, label: '1小时' },
  { value: 180, label: '3小时' },
]);

const props = defineProps({
  refreshConfig: {
    type: Object,
    default: () => ({}),
  },
});

const changeRefresh = (val) => {
  isChanged.value = true;
  if (val) {
    curRefreshConfig.value.intervalTime = 15;
  } else {
    curRefreshConfig.value.intervalTime = null;
  }
};

const changeIntervalTime = () => {
  isChanged.value = true;
};

const init = () => {
  curRefreshConfig.value.isRefresh = props.refreshConfig.isRefresh;
  curRefreshConfig.value.intervalTime = props.refreshConfig.intervalTime;
};
init();

const instance = getCurrentInstance();
const { proxy } = instance;

// 离开时
const onLeave = () => {
  if (!isChanged.value) {
    return Promise.resolve();
  }
  return proxy
    .$confirmMe(['高级功能有修改，是否保存？', '您修改了高级功能但是没有保存，是否需要保存高级功能并继续？'], '提示', {
      distinguishCancelAndClose: true,
      confirmButtonText: '保存并继续',
      cancelButtonText: '不保存',
      customClass: 'jxd-el-message-box',
      type: 'warning',
    })
    .then(() => {
      // 保存
      return Promise.resolve({
        type: 'save',
        data: curRefreshConfig.value,
      });
    })
    .catch((action) => {
      if (action === 'cancel') {
        return Promise.resolve();
      }
      return Promise.reject();
    });
};

const getConfig = () => {
  return curRefreshConfig.value;
};

const saveSuccess = () => {
  isChanged.value = false;
};

defineExpose({
  onLeave,
  getConfig,
  saveSuccess,
});
</script>
<style lang="scss" scoped>
._refresh {
  width: 1000px;
  min-height: 72px;
  background: #ffffff;
  border-radius: 2px;
  padding: 16px;
  margin-top: 24px;
  margin-left: calc(50% - 500px);
  .mar-10 {
    margin-left: 10px;
  }
  :deep(.el-switch) {
    font-size: 12px;
    line-height: 11px;
    height: 11px;
    .el-switch__core {
      height: 11px;
      background-color: #fff !important;
      &::after {
        width: 7px;
        height: 7px;
        background-color: #969696;
      }
    }
    &.is-checked {
      .el-switch__core {
        &::after {
          margin-left: -8px;
          background-color: #348fe0;
        }
      }
    }
  }
  &-head {
    display: flex;
    align-items: center;
    &-block {
      width: 3px;
      height: 10px;
      background: #348fe0;
      border-radius: 1.5px;
      display: inline-block;
    }
    &-text {
      width: 48px;
      height: 18px;
      font-weight: 600;
      font-size: 12px;
      color: #1d2129;
      line-height: 18px;
      margin: 0 5px;
    }
  }
  &-tip {
    height: 26px;
    font-weight: 400;
    font-size: 12px;
    color: #86909c;
    line-height: 26px;
    &-text1 {
      color: #4e5969;
    }
  }
  &-body {
    width: fit-content;
    background: #fbfbfb;
    padding: 16px;
    min-width: 718px;
    :deep(.el-select) {
      .el-input {
        font-size: 12px;
        .el-input__inner {
          background: transparent;
          color: #1d2129;
          height: 20px;
          line-height: 20px;
          border-radius: 0;
          border: none;
          border-bottom: 1px solid #e7e7e7;
          padding: 0 20px 0 0;
          &:hover {
            border-bottom-color: #348fe0;
          }
        }
        .el-input__suffix {
          right: 0;
          top: -1px;
          .el-input__icon {
            color: #d1d1d1;
            height: 20px;
            line-height: 20px;
            font-size: 12px;
            width: 20px;
          }
        }
        &.is-focus .el-input__inner {
          border-bottom-color: #348fe0;
        }
      }
    }
    &-text {
      height: 18px;
      font-weight: 400;
      font-size: 12px;
      color: #727272;
      line-height: 18px;
      margin-right: 12px;
    }
  }
}
</style>
