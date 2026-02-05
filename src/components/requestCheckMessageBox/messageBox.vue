<template>
  <el-dialog
    class="lcdp-dialog auth-prompt-message-box"
    :visible.sync="isShow"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <div slot="title" class="header-title">
      <span class="title-text">
        {{ hussar_t({key: 'requestCheckBox.passwordCheck', fallbackStr: '密码校验'}) }}
      </span>
    </div>
    <div
      class="loading-container"
      v-loading="authenticationLoading"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255, 255, 255, 0.8)"
    >
      <div class="message-body">
        <div class="message">
          {{ hussar_t({key: 'requestCheckBox.passwordCheckTitle', fallbackStr: '请输入账号密码以完成校验'}) }}
        </div>
        <el-input
          v-model="inputValue"
          type="password"
          :class="{ 'is-invalid': isInputInvalid }"
          :placeholder="hussar_t({key: 'requestCheckBox.passwordCheckTip', fallbackStr: '请输入账号密码'})"
        />
        <span v-if="isInputInvalid" class="error-message">{{ inputErrorMessage }}</span>
      </div>
      <div slot="footer" class="dialog-footer">
        <div class="btn-box flex flex-up-down">
          <el-button class="dialog-cancel jxd-new-dialog-button" @click="cancel">
            {{ hussar_t({key:'common.cancel', fallbackStr: '取消'}) }}
          </el-button>
          <el-button class="dialog-save jxd-new-dialog-button" :class="inputValue ? '' : 'is-disabled'" type="primary" @click="isSure">
            {{ hussar_t({key:'common.confirm', fallbackStr: '确定'}) }}
          </el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import { HIcon } from 'hussar-i18n';

export default {
  data() {
    return {
      isShow: false,
      inputValue: '', // 二次认证密码输入框绑定的数据
      onConfirmCallback: null, // 确认按钮回调
      onCancelCallback: null, // 取消按钮回调
      promptBox: 'is-disabled auth-prompt-message-box',
      authenticationLoading: false,
      isInputInvalid: false,
      checkCount: 3,
      inputErrorMessage: '',
      check: true,
    };
  },
  components: {
    HIcon,
  },
  methods: {
    validateInputData(check) {
      if (check) {
        this.isInputInvalid = false;
        this.inputErrorMessage = '';
      } else {
        this.isInputInvalid = true;
        if (this.checkCount > 1) {
          this.inputErrorMessage = this.hussar_t({ key: 'common.passWordError', fallbackStr: '密码错误，请重试' }); // 验证失败
        } else {
          this.inputErrorMessage = this.hussar_t({ key: 'axiosMsg.error2', fallbackStr: '二次认证失败，超出最大重试次数' });
        }
      }
    },
    open() {
      this.isShow = true;
    },
    // 取消按钮点击事件
    cancel() {
      this.onCancelCallback && this.onCancelCallback();
      this.inputValue = '';
      this.isShow = false;
      this.isInputInvalid = false;
      this.inputErrorMessage = '';
      this.check = true;
    },
    // 确认按钮点击事件
    isSure() {
      this.onConfirmCallback && this.onConfirmCallback();
    },
    setConfirmCallback(callback) {
      this.onConfirmCallback = callback;
    },

    setCancelCallback(callback) {
      this.onCancelCallback = callback;
    },
  },
};
</script>

<style lang="scss">
// 二次认证弹窗样式
.auth-prompt-message-box.el-dialog__wrapper {
  display: flex;
  align-items: center;

  .el-dialog {
    width: 460px;
    margin: auto !important;
    border-radius: 8px;
    background: #ffffff;
    box-shadow: 0 6px 16px 0 #00000014, 0 9px 28px 0 #0000000d, 0 12px 48px 16px #00000008;
    .el-dialog__header {
      padding: 16px 16px 10px;
      height: 50px;
      border-bottom: none;
      .header-title {
        display: flex;
        flex-direction: row;
        align-items: center;
        ::before {
          content: "\e7a5";
          font-family: "font_family" !important;
          font-size: 24px;
          font-style: normal;
          -webkit-font-smoothing: antialiased;
          color: #ffb31b;
          margin-right: 12px;
        }
        .h-icon {
          color: rgb(255, 179, 27) !important;
          width: 24px;
          height: 24px;
        }

        .title-text {
          color: #1f1f1f;
          font-size: 16px;
          font-weight: 400;
          display: flex;
          align-items: center;
          line-height: 24px;
        }
      }
    }

    .el-dialog__body {
      width: 100%;
      height: calc(100% - 50px);
      padding: 0;

      .message {
        color: #999999;
        font-size: 14px;
        font-weight: 400;
        line-height: 16px;
        padding-bottom: 16px;
      }

      .el-input {
        height: 32px;

        .el-input__inner {
          height: 32px;
          line-height: 32px;
          padding: 0 8px;
          &:hover {
            border-color: #2794F8;
          }
        }

        .el-input__inner::placeholder {
          color: #999999;
          font-size: 14px;
          font-weight: 400;
        }
      }
    }
    .dialog-save, .btn-save {
      margin-left: 0;
    }
    //.dialog-cancel, .btn-cancel {
    //  height: 32px !important;
    //  width: 80px !important;
    //  text-align: center;
    //  color: #fff;
    //  line-height: 10px;
    //  font-size: 14px;
    //  margin-right: 8px;
    //  border: 1px solid #CCCCCC;
    //  color: #878787;
    //  background-color: #ffffff;
    //  opacity: 1;
    //  border-radius: 2px!important;
    //}
    //.dialog-save, .btn-save {
    //  min-width: 80px;
    //  width: auto;
    //  height: 32px !important;
    //  line-height: 10px;
    //  text-align: center;
    //  font-size: 14px;
    //  border-radius: 2px;
    //  box-shadow: none;
    //  margin-left: 0 !important;
    //  padding: 0 12px;
    //  color: #FFFFFF;
    //  border: 1px solid #2794F8;
    //  background-color: #2794F8;
    //}
    .el-loading-mask {
      height: 100%;
      border-radius: 0 0 8px 8px;
    }
  }
}
.is-disabled.jxd-new-dialog-button.dialog-save {
  pointer-events: none;
}

</style>
<style lang="scss" scoped>
.btn-box {
  padding: 16px;
  width: 100%;
  display: flex;
  justify-content: right;
}
.message-body {
  padding: 0 16px 0 52px;
}
.lcdp-dialog .el-form-item {
  width: 100%;
  margin-bottom: 0;
}
</style>
<style>
.lcdp-dialog.el-dialog__wrapper .el-form-item__content {
  margin-left: 0!important;
}
.error-message {
  color: #FF4D4F;
  font-size: 12px;
}
.is-invalid .el-input__inner {
  border-color: #FF4D4F;
}
</style>
