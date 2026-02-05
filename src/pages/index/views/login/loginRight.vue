<template>
  <div class="login-container1 business-login right-layout">
    <!-- 语种切换 -->
    <div
      v-if="isOpen"
      class="changeLan"
    >
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          {{ selectedLang }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu
          slot="dropdown"
          class="login-dropdown-menu"
        >
          <el-dropdown-item
            v-for="language in langData"
            :key="language.langId"
            :command="language.langName"
            :disabled="language.disabled"
          >
            {{ language.langName }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <div
      class="login-bg-area"
      v-if="background && showDom"
    >
      <div
        class="login-bg-content"
        :style="`background: ${background}`"
      />
    </div>
    <div
      class="login-bg-area box_left"
      v-if="!background && showDom"
    >
      <div class="login_logo" />
      <div class="login_customLogo">
        <div class="login_bottomLeft" />
        <div class="login_bottomBottom" />
        <div class="login_bottomRight" />
        <div class="login_bottomTop" />
        <div class="login_dot" />
        <div class="login_panel2" />
        <div class="login_panel1" />
        <div class="login_list" />
        <div class="login_phone" />
        <div class="login_schedule" />
        <div class="login_flow" />
      </div>
      <div class="login_bg">
        <p class="login_left_title">
          {{ hussar_t({ key: 'login.intro_title', fallbackStr: '应用搭建，如此' }) }}
          <span class="login_left_big_text">{{ hussar_t({ key: 'login.intro_title_1', fallbackStr: '轻' }) }}</span>
          {{ hussar_t({ key: 'login.intro_title_2', fallbackStr: '松' }) }}
        </p>
        <p class="login_left_text">{{ hussar_t({ key: 'login.intro', fallbackStr: '降低企业数字化转型难度 · 释放全员数字化创造活力' }) }}</p>
        <!-- <p class="login_left_title">{{ hussar_t({ key: 'login.slogan', fallbackStr: '让软件开发更简单' }) }}</p>
        <p class="login_left_text">{{ hussar_t({ key: 'login.slogan1', fallbackStr: '助推研发效能提升 · 加速信息化建设进程 · 推进企业数字化转型' }) }}</p> -->
      </div>
    </div>
    <div class="login-box center-box box_right">
      <div class="logo-title login-right-title">
        <blob-img
          v-if="personalizedConfig.logo"
          :src="personalizedConfig.logo"
          alt=""
        />
        <img
          v-else
          src="@/assets/img/index/business/login/logo.png"
        />
        <span class="title_wel login_title_wel">{{ personalizedConfig.sysname }}</span>
      </div>
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        class="login-form login-form-right"
        :class="showTotp && showKaptcha ? 'form-higher' : 'form-lower'"
        auto-complete="on"
        label-position="left"
        :rules="rules"
      >
        <el-form-item
          prop="username"
          :class="[{ user: isValidateUserName }, showUsrInputStyle]"
          class="username"
        >
          <jxd-input
            v-model="loginForm.username"
            name="username"
            type="text"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterName', fallbackStr: '请输入用户账号' })"
          >
            <template slot="prepend"><img src="@/assets/img/index/business/login/username-icon.png" /></template>
          </jxd-input>
        </el-form-item>
        <el-form-item
          prop="p_d"
          :class="showPwdInputStyle"
        >
          <el-input
            type="password"
            v-model="loginForm.p_d"
            name="password"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterPassword', fallbackStr: '请输入密码' })"
            @keyup.enter.native="handleLogin"
          >
            <template slot="prepend"><img src="@/assets/img/index/business/login/password-icon.png" /></template>
          </el-input>
        </el-form-item>
        <el-form-item
          prop="kaptcha"
          v-if="showKaptcha"
          class="Verification-code"
          :class="showKapInputStyle"
        >
          <el-input
            type="text"
            v-model="loginForm.kaptcha"
            name="kaptcha"
            :placeholder="hussar_t({ key: 'login.enterVerification', fallbackStr: '请输入验证码' })"
            @keyup.enter.native="handleLogin"
          >
            <template slot="prepend"><img src="@/assets/img/index/business/login/code-icon.png" /></template>
            <template slot="append">
              <img
                class="verify-code"
                :src="kaptchaUrl"
                @click="getKaptcha"
              />
            </template>
          </el-input>
        </el-form-item>
        <el-form-item
          prop="totp"
          v-if="showTotp"
          :class="showTotpInputStyle"
        >
          <el-input
            type="text"
            v-model="loginForm.totp"
            name="totp"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterDPassword', fallbackStr: '请输入动态密码' })"
            @keyup.enter.native="handleLogin"
          >
            <template slot="prepend"><img src="@/assets/img/login/login-pwd.png" /></template>
          </el-input>
        </el-form-item>
        <el-button
          :loading="loading"
          type="primary"
          class="btn-save login-btn"
          @click.native.prevent="handleLogin"
        >
          {{ hussar_t({ key: 'login.go', fallbackStr: '登录' }) }}
        </el-button>
        <el-checkbox
          v-if="personalizedConfig.rememberpwd"
          v-model="remberPwdChecked"
          class="remember-pwd"
        >
          {{ hussar_t({ key: 'login.rememberP', fallbackStr: '记住密码' }) }}
        </el-checkbox>
        <div
          @click="forgetPwd"
          class="find_pwd"
        >
          {{ hussar_t({ key: 'login.forgetP', fallbackStr: '忘记密码？' }) }}
        </div>
      </el-form>
    </div>
    <div
      class="login-box login-footer"
      v-if="personalizedConfig.copyright != '-1'"
    >
      Copyright &#169;
      {{ personalizedConfig.copyright }}
    </div>
  </div>
</template>

<script setup>
import { BlobImg } from 'hussar-base';
import { onMounted, watch } from 'vue';
import { useLogin } from './useLogin';
import { useLoginConfig } from './useLoginConfig';
import jxdInput from '@/components/jxdInput/index';
// eslint-disable-next-line no-undef
const props = defineProps({
  personalizedConfig: Object,
});

const { personalizedConfig } = props;

const { background, innerBackground, showDom } = useLoginConfig();

const getLayoutData = useLoginConfig().getLayoutData;
const getBaseDataEncryption = useLoginConfig().getBaseDataEncryption;
const {
  showUsrInputStyle,
  showPwdInputStyle,
  showKapInputStyle,
  showTotpInputStyle,
  rules,
  loginFormRef,
  loading,
  loginForm,
  showTotp,
  showKaptcha,
  remberPwdChecked,
  isValidateUserName,
  kaptchaUrl,
  forgetPwd,
  handleLogin,
  getKaptcha,
  checkVerificationCodeShow,
  isOpen,
  selectedLang,
  langData,
  initInternational,
  handleCommand,
} = useLogin();

onMounted(() => {
  // 获取框架页配置信息
  getLayoutData();
  // 获取是否开启验证码
  checkVerificationCodeShow();
  // 初始化语种列表
  initInternational();
  document.querySelector('.login-bg-area').style.background = 'var(--c-themeColor)';
});
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.language {
  float: left;
  height: 22px;
  padding: 0;
  padding-right: 10px;
  padding-left: 10px;
  font-size: 14px;
  line-height: 24px;
  border-color: #ffffff !important;
  cursor: pointer;
}

.login-container1 {
  position: fixed;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .box_left {
    width: 28%;
    background-size: 100% 100%;

    .login_logo {
      float: left;
      // margin-le x;
      // margin-ri px;
      width: 40px;
      width: 40px;
      height: 40px;
      background: url('~@/assets/img/login/logo.svg') no-repeat left center;
    }

    .login_info {
      float: left;
      width: 40px;
      height: 40px;
      margin-top: 4%;
      background: url('~@/assets/img/login/HUSSARLCDP.png') no-repeat left center;
    }

    .login_text {
      width: 90%;
      height: auto;
      margin: 5% auto 0 0;

      span {
        display: inline-block;
        width: 100%;
        text-align: center;
      }

      .info-wel {
        color: #3e464c;
        font-weight: normal;
        font-size: 37px;
        line-height: 60px;
      }

      .info-text {
        color: #757a85;
        font-weight: 500;
        font-size: 18px;
        line-height: 36px;
      }
    }

    .login_bg {
      width: 100%;
      height: 30%;

      .login_could {
        position: relative;
        width: 50%;
        height: 36%;
        background: url('~@/assets/img/login/cloud.png') no-repeat right bottom;
        background-size: 35%;
        animation: jump 1s infinite alternate ease-out;
      }

      @keyframes jump {
        0% {
          transform: translateY(0);
        }
        100% {
          transform: translateY(-30%);
        }
      }

      .login-icon {
        float: right;
        width: 40%;
        height: 50%;
        margin-right: 12%;

        .el-col {
          height: 100%;
          padding-top: 18%;
          color: rgba(255, 255, 255, 1);
          font-weight: 400;
          font-size: 19px;
          line-height: 29px;
          letter-spacing: 1px;
          text-align: center;
        }

        .left-icon {
          background: url('~@/assets/img/login/left_icon.png') no-repeat top center;
          background-size: 48%;
        }

        .mid-icon {
          background: url('~@/assets/img/login/mid_icon.png') no-repeat top center;
          background-size: 48%;
        }

        .right-icon {
          background: url('~@/assets/img/login/right_icon.png') no-repeat top center;
          background-size: 48%;
        }
      }
    }
  }

  .box_right2 {
    position: fixed;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    width: 43.5%;
    margin: auto;
  }

  .btn-save:hover {
    opacity: 0.65;
  }

  .box_right .login_title {
    color: rgba(206, 211, 221, 1);
    font-weight: 400;
    font-size: 21px;
    line-height: 29px;
    letter-spacing: 4px;
  }

  .title {
    width: 100%;
    margin-bottom: 15%;

    span {
      display: inline-block;
      width: 100%;
      color: #3e464c;
      font-weight: bold;
      font-size: 32px;
      line-height: 48px;
      text-align: left;
    }

    .title_wel {
      color: rgba(39, 148, 248, 1);
      font-weight: 600;
      font-size: 34px;
      line-height: 80px;
      letter-spacing: 2px;
      text-align: center;
    }
  }

  .find_pwd {
    position: relative;
    float: right;
    width: auto;
    margin: 29px 0 0;
    color: #666666;
    font-size: 14px;
    line-height: 20px;
    cursor: pointer;

    &:hover {
      color: var(--c-themeColor);
    }
  }
}
</style>
<style>
.business-login .el-form-item__content .el-input-group {
  height: 40px;
  border-bottom: 1px solid rgba(102, 102, 102, 0.4);
}

.business-login .el-input-group__prepend {
  padding: 0;
  background: transparent;
  border-width: 0;
  border-radius: 0;
}

.business-login .el-input-group__prepend img {
  margin-top: 4px;
}

.business-login .el-input__inner {
  padding: 0 16px;
  background: transparent;
  border-width: 0;
  border-radius: 0;
}

.business-login .el-input-group__append {
  padding: 0;
  background: transparent;
  border-color: rgba(102, 102, 102, 0.4);
  border-width: 0;
}

.business-login .el-checkbox__label {
  padding-left: 4px;
  color: #666;
  line-height: 20px;
}

.business-login .el-checkbox__input.is-checked + .el-checkbox__label {
  color: #0d8eff;
}

.business-login .el-checkbox__input.is-checked .el-checkbox__inner {
  background: #0d8eff;
  border-color: #0d8eff;
}

.business-login .el-checkbox__inner:hover {
  border-color: #0d8eff;
}

.business-login input:-internal-autofill-previewed,
.business-login input:-internal-autofill-selected {
  transition: background-color 5000s ease-in-out 0s !important;
}
</style>
<style scoped>
.login-container1 {
  position: relative;
}

.center-box {
  width: 450px;
  height: 500px;
  background: linear-gradient(180deg, #ffffff, rgba(255, 255, 255, 0.88));
  /*box-shadow: 0 15px 30px 0 rgba(0,0,0,0.04);*/
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 54px 65px 30px;
  text-align: center;
}

.login-footer {
  position: absolute;
  bottom: 30px;
  left: 50%;
  color: #727272;
  font-size: 12px;
  line-height: 20px;
  transform: translateX(-50%);
}

.login-form {
  width: 100%;
}

.logo-title {
  display: flex;
  align-items: center;
  justify-content: left;
  margin-bottom: 9px;
}

.login-title {
  justify-content: center;
  padding: 70px 16px;
}

.login-right-title {
  justify-content: center;
}

.logo-title span {
  padding-left: 16px;
}

.logo-title img {
  width: 50px;
  height: auto;
}

.title_wel {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
  font-size: 26px;
  line-height: 37px;
}

.login_title_wel {
  color: #333333;
}

.btn-save.login-btn {
  background-color: var(--c-themeColor) !important;
}

.btn-save {
  width: 100%;
  height: 48px;
  margin: 40px 0 0;
  padding: 0;
  color: #ffffff;
  font-size: 20px;
  line-height: 48px;
  background: #0d8eff !important;
  border: 0;
  border-radius: 4px;
  box-shadow: 0 6px 10px 0 rgba(13, 142, 255, 0.2);
}

.el-form-item {
  margin: 29px 0 0;
}

.remember-pwd {
  float: left;
  margin-top: 29px;
}

.errors {
  position: relative;
  top: 1px;
  display: block;
  width: 100%;
  margin-top: 3px;
  margin-bottom: -20px;
  padding: 4px 10px;
  color: #e77373;
  font-size: 12px;
  line-height: 30px;
  text-align: left;
  background: rgba(255, 245, 245, 1);
  border: 1px solid rgba(231, 115, 115, 1);
  border-radius: 3px;
}

.errors:before /*, .el-form-item__error:before */ {
  margin-right: 2px;
  color: #e77373;
  font-family: element-icons !important;
  content: '\e7a3';
}

@media screen and (max-width: 1600px) {
  .center-box {
    top: 50%;
  }
}

.login-form-right :deep(.el-input__inner) {
  height: inherit;
}

.login-form-right :deep(.el-form-item__content) {
  border: 1px solid #dee1e8;
}

.login-form-right :deep(.el-input-group) {
  width: calc(100% - 12px);
  margin-top: 0;
  margin-left: 12px;
  vertical-align: middle;
  border-bottom: none;
}
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
$left-box-width: 65%;
$right-box-width: 35%;
$mid-form-item-height: 40px;

// 登录页面输入框聚焦时取消边框线
.business-login .login-box :deep(.login-form) .el-form-item .el-form-item__content .el-input .el-input__inner {
  border: none;
}

.login-bg-content {
  height: 100%;
  background-size: 100% 100% !important;
}

.right-layout {
  .login-bg-area {
    //background: var(--c-themeColor);
    width: $left-box-width;
    height: 100%;

    /*左侧盒子*/
    &.box_left {
      width: $left-box-width;
      // background: url("~@/assets/img/login/left_img1.png") no-repeat center center;
      position: relative;

      .login_logo {
        position: absolute;
        top: 4%;
        left: 5%;
        width: 106px;
        height: 34px;
        background: url('~@/assets/img/login/logo.jpg') no-repeat left center;
        background-size: 100% auto;
      }

      .login_customLogo {
        position: absolute;
        top: 18%;
        left: 50%;
        width: 1002px;
        height: 637.47px;
        transform: translateX(-50%);
      }

      .login_bottomLeft {
        position: absolute;
        top: 23.5%;
        left: 24%;
        width: 466px;
        height: 389px;
        background: url('~@/assets/img/login/login_bgLeft.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_bottomBottom {
        position: absolute;
        top: 83%;
        left: 51%;
        width: 785px;
        height: 165px;
        background: url('~@/assets/img/login/login_bgDown.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_bottomRight {
        position: absolute;
        top: 25%;
        left: 78%;
        width: 466px;
        height: 389px;
        background: url('~@/assets/img/login/login_bgRight.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_bottomTop {
        position: absolute;
        top: 9%;
        left: 50%;
        width: 581px;
        height: 581px;
        background: url('~@/assets/img/login/login_bgCircle.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_dot {
        position: absolute;
        top: 32.5%;
        left: 8.5%;
        width: 824px;
        height: 359px;
        background: url('~@/assets/img/login/login_dot.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
        animation: dotMove 4s linear infinite;
      }

      @keyframes dotMove {
        0% {
          transform: translate(0, 0);
        }
        25% {
          transform: translate(0px, 5px);
        }
        50% {
          transform: translate(0px, 0px);
        }
        75% {
          transform: translate(0px, -5px);
        }
        100% {
          transform: translate(0px, 0px);
        }
      }

      .login_panel2 {
        position: absolute;
        top: 15%;
        left: 45%;
        width: 525px;
        height: 354px;
        background: url('~@/assets/img/login/login_panel2.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_panel1 {
        position: absolute;
        top: 22%;
        left: 51%;
        width: 578px;
        height: 410px;
        background: url('~@/assets/img/login/login_panel1.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_list {
        position: absolute;
        top: 33.5%;
        left: 13%;
        width: 174px;
        height: 138px;
        background: url('~@/assets/img/login/login_list.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
        animation: listMove 3.8s ease-in-out infinite;
      }

      @keyframes listMove {
        0% {
          transform: translate(0, 0);
        }
        50% {
          transform: translate(0px, 10px);
        }
        100% {
          transform: translate(0px, 0px);
        }
      }

      .login_phone {
        position: absolute;
        top: 47%;
        left: 76%;
        width: 206px;
        height: 306px;
        background: url('~@/assets/img/login/login_phone.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
      }

      .login_schedule {
        position: absolute;
        top: 69%;
        left: 19.3%;
        width: 152px;
        height: 109px;
        background: url('~@/assets/img/login/login_schedule.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
        animation: scheduleMove 4.5s ease-in-out infinite;
      }

      @keyframes scheduleMove {
        0% {
          transform: translate(0, 0);
        }
        50% {
          transform: translate(0px, -10px);
        }
        100% {
          transform: translate(0px, 0px);
        }
      }

      .login_flow {
        position: absolute;
        top: 21%;
        left: 74%;
        width: 140px;
        height: 123px;
        background: url('~@/assets/img/login/login_flow.png') no-repeat center center;
        background-size: 100% auto;
        transform: translateX(-50%);
        animation: flowMove 4s ease-in-out infinite;
      }

      @keyframes flowMove {
        0% {
          transform: translate(0, 0);
        }
        50% {
          transform: translate(0px, -10px);
        }
        100% {
          transform: translate(0px, 0px);
        }
      }

      .login_bg {
        position: absolute;
        top: 18%;
        width: 100%;
        height: 30%;

        .login_left_title {
          margin-bottom: 12px;
          color: #ffffff;
          font-weight: 500;
          font-size: 28px;
          line-height: 40px;
          text-align: center;
        }

        .login_left_big_text {
          margin: 0 4px;
          margin-right: 6px;
          font-weight: 400;
          font-size: 38px;
          font-style: italic;
        }
        .login_left_text {
          color: #ffffff;
          font-weight: 400;
          font-size: 20px;
          line-height: 28px;
          text-align: center;
        }
      }
    }
  }

  .login-bg-content {
    width: 100%;
  }

  .login-box {
    width: $right-box-width;
    right: 0;
    left: auto;
    transform: translate(0, -50%);
    // padding: 54px 10% 30px;
    padding: 6% 7.5% 0 7.5%;
    background: #fff;
    box-shadow: none;
  }

  .login-footer {
    padding: 0;
    text-align: center;
  }
}

.left-layout {
  .login-bg-content {
    position: absolute;
    right: 0;
    width: 60%;
  }

  .login-box {
    left: 0;
    width: 40%;
    padding: 54px 10% 30px;
    background: #fff;
    box-shadow: none;
    transform: translate(0, -50%);
  }
}
.is-error.inputStyle {
  :deep(.el-form-item__content) {
    border: 1px solid #f56c6c !important;
  }
}

.Verification-code {
  .verify-code {
    width: 80px;
    height: 98%;
    cursor: pointer;
  }
}
/*中英文切换*/
.changeLan {
  position: absolute;
  top: 0px;
  right: 0px;
  padding: 40px 80px 40px 40px;

  .el-dropdown-link {
    color: #262626;
    cursor: pointer;
  }
  .login-dropdown-menu {
    max-height: 280px;
    overflow: hidden;
  }
  .login-dropdown-menu:hover {
    overflow: auto;
  }
  .login-dropdown-menu::-webkit-scrollbar {
    width: 14px;
  }
}
</style>
