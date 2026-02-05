<template>
  <div v-tippy="{ theme: 'j-light' }">
    <div
      class="_publish"
      v-loading="loading"
    >
      <div class="_publish-head">
        <span class="_publish-head-block"></span>
        <span class="_publish-head-text">公开查询链接</span>
        <el-switch
          v-model="publicConfig.isPublish"
          active-color="#348FE0"
          inactive-color="#969696"
          :width="18"
          @change="changePublish"
        ></el-switch>
      </div>
      <span class="_publish-tip">开启后，可以让组织架构外的用户访问数据看板，访问时无需登录。</span>
      <div
        class="_publish-body"
        v-if="publicConfig.isPublish"
      >
        <div class="_publish-body-link">
          <span
            class="_publish_body-text"
            style="flex: 1"
          >
            {{ publicConfig.link }}
          </span>
          <span class="mar-10">
            <h-icon
              :data="require('@hussar/icon-common/data/shuaxin.json')"
              class="_publish-body-link-btn"
              data-tippy-content="刷新"
              @click="refresh('link')"
            />
            <h-icon
              :data="require('@hussar/icon-common/data/copy.json')"
              class="_publish-body-link-btn"
              data-tippy-content="复制"
              @click="copy"
            />
            <h-icon
              :data="require('@hussar/icon-common/data/dakailianjie.json')"
              class="_publish-body-link-btn"
              data-tippy-content="打开"
              @click="openUrl"
            />
            <span data-tippy-content="二维码">
              <h-icon
                :data="require('@hussar/icon-common/data/code.json')"
                class="_publish-body-link-btn"
                ref="qrCodeRef"
              />
            </span>
          </span>
        </div>
        <div class="_publish-body-pwd">
          <span class="_publish-body-pwd-text">凭密码填写</span>
          <el-tooltip
            content="打开后，填写者需要输入正确的密码，方可查询数据。"
            placement="top-start"
            effect="light"
            popper-class="panel-setter-tooltip"
          >
            <h-icon
              :data="require('@hussar/icon-dashboard/data/icon-public-help.json')"
              class="_publish-body-pwd-icon"
            />
          </el-tooltip>
          <el-switch
            v-model="publicConfig.isCopyPwd"
            active-color="#348FE0"
            inactive-color="#969696"
            :width="18"
            style="margin-top: 2px"
            @change="changePwd"
          ></el-switch>
        </div>
        <div
          v-if="publicConfig.isCopyPwd"
          class="_publish-body-copy"
        >
          <span class="_publish_body-text">{{ publicConfig.pwd }}</span>
          <h-icon
            :data="require('@hussar/icon-common/data/shuaxin.json')"
            class="_publish-body-copy-icon"
            data-tippy-content="刷新"
            @click="refresh('pwd')"
          />
          <span
            class="_publish-body-copy-text"
            @click="copyPwd"
          >
            复制密码及链接
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getCurrentInstance, ref } from 'vue';
import { TippyDirective } from '@hussar/components/lib/components/tippy/';
import { useQRcode } from '../utils/src_use_useQRcode';
import { useCopyToClipboard } from '../utils/copy';
import { HIcon } from '@hussar/icon-dashboard';
import { Message } from 'element-ui';
import { publish, getHasPass } from '@hussar/board-common';

const vTippy = TippyDirective;
const qrCodeRef = ref(null);

// 是否修改过
const isChanged = ref(false);

// eslint-disable-next-line vue/no-dupe-keys
const publicConfig = ref({
  isPublish: false,
  isCopyPwd: false,
  pwd: '',
  shortCode: '',
  link: '',
});
const link = ref('');
const loading = ref(false);

const props = defineProps({
  publicConfig: {
    type: Object,
    default: () => ({}),
  },
  panelId: {
    type: String,
    default: '',
  },
  appId: {
    type: String,
    default: '',
  },
});

// 初始化
const init = () => {
  publicConfig.value.link = props.publicConfig.link;
  publicConfig.value.pwd = props.publicConfig.pwd;
  publicConfig.value.isPublish = props.publicConfig.isPublish;
  publicConfig.value.shortCode = props.publicConfig.shortCode;
  publicConfig.value.isCopyPwd = props.publicConfig.isCopyPwd;
  link.value = props.publicConfig.link;
};
init();

// 更新链接
const changePublish = (val) => {
  isChanged.value = true;
  loading.value = true;
  const panelId = props.panelId;
  const appId = props.appId;
  let dashEntryPub = {
    panelId: panelId,
    linkStatus: 0,
    linkAddress: '/public-board/#/b/' + appId + '/' + panelId,
    hasPass: 0, // 是否开启密码验证
  };
  if (val) {
    dashEntryPub.linkStatus = 1;
  } else {
    dashEntryPub.linkStatus = 0;
  }
  if (publicConfig.value.isCopyPwd) {
    dashEntryPub.hasPass = 1;
  } else {
    dashEntryPub.hasPass = 0;
  }
  publish(dashEntryPub).then((res) => {
    publicConfig.value.link = res.data.linkAddress;
    publicConfig.value.shortCode = res.data.linkShortAddress;
    link.value = res.data.linkAddress;
    loading.value = false;
  });
};

useQRcode(qrCodeRef, link);

// 更新密码
const changePwd = (val) => {
  isChanged.value = true;
  loading.value = true;
  const panelId = props.panelId;
  const appId = props.appId;
  let dashEntryPub = {
    panelId: panelId,
    linkStatus: 0,
    linkAddress: '/public-board/#/b/' + appId + '/' + panelId,
    hasPass: 0, // 是否开启密码验证
  };
  if (publicConfig.value.isPublish) {
    dashEntryPub.linkStatus = 1;
  } else {
    dashEntryPub.linkStatus = 0;
  }
  if (val) {
    dashEntryPub.hasPass = 1;
  } else {
    dashEntryPub.hasPass = 0;
  }
  getHasPass(dashEntryPub).then((res) => {
    publicConfig.value.pwd = res.msg;
    loading.value = false;
  });
};

// 打开链接
const openUrl = () => {
  window.open(publicConfig.value.link);
};

const instance = getCurrentInstance();
const { proxy } = instance;

// 刷新链接 or 刷新密码
const refresh = (val) => {
  if (val === 'link') {
    return proxy
      .$confirmMe(['确定重新生成链接么？', '此操作将使之前的对外链接失效，是否继续？'], '提示', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        customClass: 'jxd-el-message-box',
        type: 'warning',
      })
      .then(() => changePublish(publicConfig.value.isPublish))
      .catch((action) => {
        if (action === 'cancel') {
          return Promise.resolve();
        }
        return Promise.reject();
      });
  } else {
    changePwd(publicConfig.value.isCopyPwd);
  }
};

// 复制链接及密码
const copyPwd = () => {
  const val = publicConfig.value.link + '   密码：' + publicConfig.value.pwd;
  let { isSuccessRef } = useCopyToClipboard(val);
  if (isSuccessRef) {
    Message({
      message: '复制链接及密码成功',
      type: 'success',
      customClass: 'jxd-el-message',
    });
  } else {
    Message({
      message: '复制链接及密码失败',
      type: 'error',
      customClass: 'jxd-el-message',
    });
  }
};

// 复制链接
const copy = () => {
  let { isSuccessRef } = useCopyToClipboard(publicConfig.value.link);
  if (isSuccessRef) {
    Message({
      message: '复制链接成功',
      type: 'success',
      customClass: 'jxd-el-message',
    });
  } else {
    Message({
      message: '复制链接失败',
      type: 'error',
      customClass: 'jxd-el-message',
    });
  }
};

// 离开时
const onLeave = () => {
  if (!isChanged.value) {
    return Promise.resolve();
  }
  return proxy
    .$confirmMe(['数据看板发布有修改，是否保存？', '您修改了数据看板发布但是没有保存，是否需要保存并继续？'], '提示', {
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
        data: publicConfig.value,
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
  return publicConfig.value;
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
._publish {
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
  }
  &-body {
    width: fit-content;
    background: #fbfbfb;
    padding: 16px;
    min-width: 718px;
    &-text {
      height: 18px;
      font-weight: 400;
      font-size: 12px;
      color: #1d2129;
      line-height: 18px;
    }
    &-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      &-btn {
        color: #969696;
        margin-left: 8px;
        cursor: pointer;
        outline: none;
        width: 16px;
        height: 16px;
      }
      &-btn:hover {
        color: #348fe0;
      }
    }
    &-pwd {
      display: flex;
      align-items: center;
      margin: 15px 0 4px 0;
      &-text {
        height: 18px;
        font-weight: 400;
        font-size: 12px;
        color: #727272;
        line-height: 18px;
      }
      &-icon {
        color: #348fe0;
        margin: 0 4px;
      }
    }
    &-copy {
      display: flex;
      align-items: center;
      &-icon {
        color: #969696;
        margin: 0 8px 0 16px;
        cursor: pointer;
        outline: none;
      }
      &-text {
        width: 84px;
        height: 17px;
        font-weight: 400;
        font-size: 12px;
        color: #348fe0;
        cursor: pointer;
        &:hover {
          color: #2e81ca;
        }
      }
    }
  }
}
:deep(.el-scrollbar__bar.is-vertical > div) {
  display: none;
}
.jxd-el-message-box .el-message-box__content .el-message-box__status + .el-message-box__message div p:nth-last-child(2):first-child ~ p{
  color: grey;
  font-weight: 700;
  font-size: 14px;
}
</style>
