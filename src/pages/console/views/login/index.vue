<template>
  <div class="login-container">
    <div class="login-box box_left">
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
        <!-- <p class="login_left_title">{{ hussar_t({ key: 'login.slogan', fallbackStr: '让软件开发更简单'}) }}</p>
        <p class="login_left_text">{{ hussar_t({ key: 'login.slogan1', fallbackStr: '助推研发效能提升 · 加速信息化建设进程 · 推进企业数字化转型'}) }}</p> -->
      </div>
    </div>
    <div class="login-box box_right">
      <!-- 语种切换 -->
      <!-- <div v-if="isOpen" class="changeLan">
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
      </div> -->

      <el-form
        ref="loginForm"
        :model="loginForm"
        class="login-form"
        :class=" showTotp && showKaptcha ? 'form-higher' : 'form-lower'"
        auto-complete="on"
        label-position="left"
        :rules="rules"
      >
        <div class="title">
          <span class="title_wel">{{ hussar_t({ key: 'login.welcome', fallbackStr: '欢迎登录'}) }}</span>
          <span class="title_wel">{{ cslLayoutSysName }}</span>
        </div>
        <el-form-item prop="username" :class="{user:isValidateUserName}" class="username" :label="hussar_t({ key: 'setWelcome.userName', fallbackStr: '用户名'})">
          <jxd-input
            v-model="loginForm.username"
            name="username"
            type="text"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterName', fallbackStr: '请输入用户账号'})"
            :class="showUsrInputStyle"
          >
            <template slot="prepend"><img src="@/assets/img/login/login-user.png"></template>
          </jxd-input>
        </el-form-item>
        <el-form-item prop="p_d" :label="hussar_t({ key: 'login.password', fallbackStr: '密码'})">
          <el-input
            :type="pwdType"
            v-model="loginForm.p_d"
            name="password"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterPassword', fallbackStr: '请输入密码'})"
            @keyup.enter.native="handleLogin"
            :class="showPwdInputStyle"
          >
            <template slot="prepend"><img src="@/assets/img/login/login-pwd.png"></template>
          </el-input>
        </el-form-item>
        <el-form-item prop="kaptcha" v-if="showKaptcha" class="kaptcha">
          <el-input
            type="text"
            v-model="loginForm.kaptcha"
            name="kaptcha"
            :placeholder="hussar_t({ key: 'login.enterVerification', fallbackStr: '请输入验证码'})"
            @keyup.enter.native="handleLogin"
            :class="showKapInputStyle"
          >
            <template slot="append">
              <img
                style="width: 80px; height: 37px;cursor: pointer;"
                :src="kaptchaUrl"
                @click="getKaptcha"
              >
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="totp" v-if="showTotp" class="totp">
          <el-input
            type="text"
            v-model="loginForm.totp"
            name="totp"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterDPassword', fallbackStr: '请输入动态密码'})"
            @keyup.enter.native="handleLogin"
            :class="showTotpInputStyle"
          >
            <template slot="prepend"><img src="@/assets/img/login/login-pwd.png"></template>
          </el-input>
        </el-form-item>
        <div @click="forgetPwd" class="find_pwd">
          {{ hussar_t({ key: 'login.forgetP', fallbackStr: '忘记密码？'}) }}
        </div>
        <el-button :loading="loading" type="primary" class="btn-save" @click.native.prevent="handleLogin">
          {{ hussar_t({ key: 'login.go', fallbackStr: '登录'}) }}
        </el-button>
      </el-form>
    </div>
  </div>
</template>
<script>
import { hussarAxiosRequestUtils, HussarPasswordEncryption, tenantUtils, BlobImg, caching, getConfigInfo } from 'hussar-base';
import { LoginApi } from '@/api/loginApi';
import { v1 as uuid } from 'uuid';
import jxdInput from '@/components/jxdInput/index';
import { sm3Checksum } from 'hussar-crypto';
import user from "@/pages/console/store/modules/user";
import { initI18n_public, loadI18nMessagesAsync_public, setCacheLangMessages, setCacheActiveLang, setI18nLanguage } from 'hussar-i18n';
import { useI18nInternat } from '@/utils/useI18n';
export default {
  name: 'Login',
  components: {
    jxdInput,
    BlobImg
  },
  computed: {
    internationalization() {
      return this.$store.getters.internationalization;
    },
    cslLayoutLogo() {
      return this.$store.state.config.cslLayoutLogo;
    },
    cslLayoutSysName() {
      return this.$store.state.config.cslLayoutSysName;
    },
    rules() {
      const validateUserName = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(this.hussar_t({ key: 'login.userNameNotNull', fallbackStr: '用户名不能为空' })));
          this.showUsrInputStyle = 'inputStyle';
        } else {
          this.showUsrInputStyle = '';
          callback();
        }
      };
      const validatePwd = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(this.hussar_t({ key: 'login.passwordNotNull', fallbackStr: '密码不能为空' })));
          this.showPwdInputStyle = 'inputStyle';
        } else {
          this.showPwdInputStyle = '';
          callback();
        }
      };
      const validateKaptcha = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(this.hussar_t({ key: 'login.verificationNotNull', fallbackStr: '验证码不能为空' })));
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.showKapInputStyle = 'inputStyle';
        } else {
          this.showKapInputStyle = '';
          callback();
        }
      };
      const validateTotp = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(this.hussar_t({ key: 'login.DPasswordNotNull', fallbackStr: '动态密码不能为空' })));
          this.showTotpInputStyle = 'inputStyle';
        } else {
          this.showTotpInputStyle = '';
          callback();
        }
      };
      return {
        username: [{ validator: validateUserName, trigger: 'blur' }],
        p_d: [{ validator: validatePwd, trigger: 'blur' }],
        kaptcha: [{ validator: validateKaptcha, trigger: 'blur' }],
        totp: [{ validator: validateTotp, trigger: 'blur' }]
      };
    }
  },
  data() {
    return {
      // rules: {
      //   username: [{ validator: validateUserName, trigger: 'blur' }],
      //   p_d: [{ validator: validatePwd, trigger: 'blur' }],
      //   kaptcha: [{ validator: validateKaptcha, trigger: 'blur' }],
      //   totp: [{ validator: validateTotp, trigger: 'blur' }]
      // },
      loginForm: {
        username: '',
        p_d: '',
        kaptcha: '',
        totp: '',
        kaptchasuffix: ''
      },
      publicKey: '',
      loading: false,
      pwdType: 'password',
      redirect: undefined,
      isValidateUserName: false,
      isValidatePassword: false,
      isValidateKaptcha: false,
      isValidateTotp: false,
      validateInfoUserName: '',
      validateInfoP_d: '',
      validateInfoKaptcha: '',
      validateInfoTotp: '',
      showTotp: false,
      showKaptcha: false,
      kaptchaUrl: '',
      year: '',
      showUsrInputStyle: '',
      showPwdInputStyle: '',
      showKapInputStyle: '',
      showTotpInputStyle: '',
      isOpen: false, // 是否开启国际化
      selectedLang: '英语',
      langData: []
    };
  },
  watch: {
    $route: {
      handler: function (route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  created() {
    this.getBaseDataEncryption();
    this.checkShow();
    this.getData();
    getConfigInfo();
  },

  mounted() {
    this.initInternational();
  },
  methods: {
    initInternational() {
      initI18n_public()
        .then(({ i18nData, activeLang }) => {
          this.isOpen = i18nData.enabled;
          if (!i18nData.enabled) {
            const { useQueryAllZhLangPack } = useI18nInternat();
            useQueryAllZhLangPack().then((data) => {
              setCacheActiveLang({ lang: 'zh-CN' });
              setCacheLangMessages({ lang: 'zh-CN', messages: data });
              setI18nLanguage('zh-CN', data);
            });
          }
          this.langData = i18nData.sysMultiLangs;
          this.selectedLang = activeLang.langName;
          const newLan = this.langData?.find((item) => item.langName === this.selectedLang);
          if (newLan) {
            newLan.disabled = true;
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    handleCommand(val) {
      const oldLan = this.langData.find((item) => item.langName === this.selectedLang);
      if (oldLan) {
        oldLan.disabled = false;
      }
      this.selectedLang = val || '';
      const newLan = this.langData.find((item) => item.langName === val);
      if (newLan) {
        newLan.disabled = true;
        loadI18nMessagesAsync_public(newLan.langCode);
      }
      // 切换语种时清空表单验证信息
      this.$refs.loginForm.clearValidate();
    },
    getData() {
      const newTime = new Date();
      this.year = newTime.getFullYear();
    },

    changeLanguage(value) {
      this.$i18n.locale = value;
      this.$store.dispatch('setLanguage', value);
      window.document.documentElement.setAttribute(
        'international-style',
        value
      );
      document.getElementById('indexTitle').innerText = this.hussar_t({ key: 'navbar.title', fallbackStr: '轻骑兵低代码开发平台' });
      window.vm = this;
    },
    checkShow() {
      hussarAxiosRequestUtils.getAction(LoginApi.getTotpKapcha).then(res => {
        if (res.code === 10000) {
          this.showTotp = res.data.totp;
          this.showKaptcha = res.data.kaptcha;
          // 多租户模式下需要填写租户编号时，显示租户编号
          if (this.showKaptcha) {
            this.getKaptcha();
          }
        }
      });
    },
    getKaptcha() {
      const api = window.baseUrl;
      const randomUuid = uuid();
      this.loginForm.kaptchasuffix = randomUuid;
      this.kaptchaUrl =
        api +
        LoginApi.getKaptchaUrl +
        '?t=' +
        new Date().getTime() +
        '&kaptchasuffix=' +
        randomUuid;
    },
    forgetPwd() {
      const tcodeInUrl = tenantUtils.getTCodeFromURL();
      let path = '/forgetPwd';
      if (tcodeInUrl) {
        path = path + '?tcode=' + tcodeInUrl;
      }
      this.$router.push({
        path
      });
    },
    getBaseDataEncryption() {
      this.$store.dispatch('getBaseDataEncryption');
    },
    handleLogin() {
      if (this.loading) {
        return;
      }
      if (this.loginForm.username === '') {
        this.$refs.loginForm.validateField('username');
        this.showUsrInputStyle = 'inputStyle';
        return;
      }
      if (this.loginForm.p_d === '') {
        this.$refs.loginForm.validateField('p_d');
        this.showPwdInputStyle = 'inputStyle';
        return;
      }
      if (this.showKaptcha && this.loginForm.kaptcha === '') {
        this.$refs.loginForm.validateField('kaptcha');
        this.showKapInputStyle = 'inputStyle';
        return;
      }
      if (this.showTotp && this.loginForm.totp === '') {
        this.$refs.loginForm.validateField('totp');
        this.showTotpInputStyle = 'inputStyle';
        return;
      }
      this.loading = true;
      const passwordEncryption = new HussarPasswordEncryption();
      const password = passwordEncryption.encrypt(this.loginForm.p_d);
      const userInfo = {
        username: this.loginForm.username,
        password, // pwd
        code: '',
        randomStr: 'blockPuzzle',
        isIndex: 'console',
        kaptcha: this.loginForm.kaptcha,
        totp: this.loginForm.totp,
        kaptchasuffix: this.loginForm.kaptchasuffix,
      };
      var param = {
        username: userInfo.username,
      }
      if (user.state.tenantEnable) {
        //开启租户模式
        hussarAxiosRequestUtils.getAction(LoginApi.getTenantConfig).then((res) => {
          if (res.code === 10000) {
              hussarAxiosRequestUtils.getAction(LoginApi.getTenantMsg,param).then(res => {
                if (res.code === 10000) {
                  const headers = {
                    seckey: sm3Checksum(this.loginForm.username + password),
                  };
                  caching.local.set('tcode', res.data.tenantCode);
                  this.$store.dispatch('Login', { userInfo, headers }).then(res => {
                    this.isValidateUserName = false;
                    this.isValidatePassword = false;
                    this.isValidateKaptcha = false;
                    this.isValidateTotp = false;
                    let path = this.$route.query.toPath;
                    if (!path) {
                      path = '/';
                    }
                    const obj = { ...this.$route.query, toPath: '', systemParams: this.$route.query.systemParams };
                    for (const key in obj) {
                      if (!obj[key]) {
                        delete obj[key];
                      }
                    }
                    this.$router.push({ path: path, query: obj }).finally(() => {
                      this.loading = false;
                    });
                  }).catch((res) => {
                    this.loginForm.kaptcha = '';
                    this.loginForm.totp = '';
                    this.loading = false;
                    if (this.showKaptcha) {
                      this.getKaptcha();
                    }
                  });
                }
              })
          }
        })
      } else {
        //不开租户模式
          const headers = {
            seckey: sm3Checksum(this.loginForm.username + password),
          };
          this.$store.dispatch('Login', { userInfo, headers }).then(res => {
            this.isValidateUserName = false;
            this.isValidatePassword = false;
            this.isValidateKaptcha = false;
            this.isValidateTotp = false;
            let path = this.$route.query.toPath;
            if (!path) {
              path = '/';
            }
            const obj = { ...this.$route.query, toPath: '', systemParams: this.$route.query.systemParams };
            for (const key in obj) {
              if (!obj[key]) {
                delete obj[key];
              }
            }
            this.$router.push({ path: path, query: obj }).finally(() => {
              this.loading = false;
            });
          }).catch((res) => {
            this.loginForm.kaptcha = '';
            this.loginForm.totp = '';
            this.loading = false;
            if (this.showKaptcha) {
              this.getKaptcha();
            }
          });
      }
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>

$left-box-width: 65%;
$right-box-width: 35%;
$mid-form-item-height: 40px;

/*整个登录页*/
.login-container {
  position: fixed;
  height: 100%;
  width: 100%;
  background-color: #FFFFFF;

  .login-box {
    float: left;
    height: 100%;

    /*左侧盒子*/
    &.box_left {
      width: $left-box-width;
      background: url("~@/assets/img/login/left_img1.png") no-repeat center center;
      position: relative;

      .login_logo {
        position: absolute;
        top: 4%;
        left: 5%;
        width: 106px;
        height: 34px;
        background: url("~@/assets/img/login/logo.jpg") no-repeat left center;
        background-size: 100% auto;
      }

      .login_customLogo {
        width: 1002px;
        height: 637.47px;
        position: absolute;
        left: 50%;
        top: 18%;
        transform: translateX(-50%);
      }

      .login_bottomLeft {
        position: absolute;
        top: 23.5%;
        left: 24%;
        width: 466px;
        height: 389px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_bgLeft.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_bottomBottom {
        position: absolute;
        top: 83%;
        left: 51%;
        width: 785px;
        height: 165px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_bgDown.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_bottomRight {
        position: absolute;
        top: 25%;
        left: 78%;
        width: 466px;
        height: 389px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_bgRight.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_bottomTop {
        position: absolute;
        top: 9%;
        left: 50%;
        width: 581px;
        height: 581px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_bgCircle.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_dot {
        position: absolute;
        top: 32.5%;
        left: 8.5%;
        width: 824px;
        height: 359px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_dot.png") no-repeat center center;
        background-size: 100% auto;
        animation: dotMove 4s linear infinite;
      }

      @keyframes dotMove {
        0% { transform: translate(0, 0); }
        25% { transform: translate(0px, 5px); }
        50% { transform: translate(0px, 0px); }
        75% { transform: translate(0px, -5px); }
        100% { transform: translate(0px, 0px); }
      }

      .login_panel2 {
        position: absolute;
        top: 15%;
        left: 45%;
        width: 525px;
        height: 354px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_panel2.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_panel1 {
        position: absolute;
        top: 22%;
        left: 51%;
        width: 578px;
        height: 410px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_panel1.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_list {
        position: absolute;
        top: 33.5%;
        left: 13%;
        width: 174px;
        height: 138px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_list.png") no-repeat center center;
        background-size: 100% auto;
        animation: listMove 3.8s ease-in-out infinite;
      }

      @keyframes listMove {
        0% { transform: translate(0, 0); }
        50% { transform: translate(0px, 10px); }
        100% { transform: translate(0px, 0px); }
      }

      .login_phone {
        position: absolute;
        top: 47%;
        left: 76%;
        width: 206px;
        height: 306px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_phone.png") no-repeat center center;
        background-size: 100% auto;
      }

      .login_schedule {
        position: absolute;
        top: 69%;
        left: 19.3%;
        width: 152px;
        height: 109px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_schedule.png") no-repeat center center;
        background-size: 100% auto;
        animation: scheduleMove 4.5s ease-in-out infinite;
      }

      @keyframes scheduleMove {
        0% { transform: translate(0, 0); }
        50% { transform: translate(0px, -10px); }
        100% { transform: translate(0px, 0px); }
      }

      .login_flow {
        position: absolute;
        top: 21%;
        left: 74%;
        width: 140px;
        height: 123px;
        transform: translateX(-50%);
        background: url("~@/assets/img/login/login_flow.png") no-repeat center center;
        background-size: 100% auto;
        animation: flowMove 4s ease-in-out infinite;
      }

      @keyframes flowMove {
        0% { transform: translate(0, 0); }
        50% { transform: translate(0px, -10px); }
        100% { transform: translate(0px, 0px); }
      }

      .login_bg {
        width: 100%;
        height: 30%;
        position: absolute;
        top: 18%;

        .login_left_title {
          line-height: 40px;
          font-weight: 500;
          font-size: 28px;
          color: #FFFFFF;
          text-align: center;
          margin-bottom: 12px;
        }

        .login_left_big_text {
          margin: 0 4px;
          margin-right: 6px;
          font-weight: 400;
          font-size: 38px;
          font-style: italic;
        }

        .login_left_text {
          line-height: 28px;
          font-weight: 400;
          font-size: 20px;
          color: #FFFFFF;
          text-align: center;
        }
      }
    }

    /*右侧侧盒子*/
    &.box_right {
      width: $right-box-width;
      position: relative;

      /*中英文切换*/
      .changeLan {
        float: right;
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

      /*登录表单标题*/
      .title {
        width: 100%;
        margin-bottom: 14.5%;
        padding-top: 7.5%;

        .title_wel {
          display: inline-block;
          width: 100%;
          line-height: 45px;
          font-weight: 500;
          font-size: 32px;
          color: #262626;
        }
      }

      /*登录表单*/
      .login-form {
        position: absolute;
        left: 15%;
        top: 16%;
        width: 66%;
        max-width: 100%;
        padding: 0 2.5% 0 6.5% ;
        background: url("~@/assets/img/login/right_bg.png") no-repeat center center;
        background-size: 100% 100% ;

        :deep(.el-form-item) {
          width: 100%;
          margin-bottom: 8%;

          .el-form-item__label {
            line-height: 22px;
            font-weight: 400;
            font-size: 16px;
            color: #262626;
            margin-bottom: 8px;
          }

          .el-form-item__content {
            margin-left: 0;
            margin-top: 30px;
            height: $mid-form-item-height;

            .el-input {
              height: 100%;
              border: 1px solid #D9D9D9;
              border-radius: 3px;

              .el-input-group__prepend {
                border: none;
                background: #FFFFFF;
                position: relative;
                width: 36px;

                img {
                  width: 16px;
                  height: 16px;
                  position: absolute;
                  left: 12px;
                  top: 50%;
                  transform: translateY(-50%);
                }
              }

              .el-input__inner {
                height: 100%;
                line-height: 38px;
                background: #FFFFFF;
                border: none;
                padding-left: 4px;
              }
            }
          }

          &.is-error {
            .inputStyle {
              border: 1px solid #f56c6c;
            }
          }
        }

        :deep(.kaptcha){
          .el-input-group__append{
            border:none;
          }
        }
        /*登录按钮*/
        .btn-save {
          width: 100%;
          height: $mid-form-item-height;
          line-height: 25px;
          margin-top: 5%;
          margin-bottom: 20%;
          font-size: 16px;
          font-weight: 500;
          border: 0 solid transparent;
          border-radius: 3px;
          color: rgba(255, 255, 255, 1);
          background: #0D8EFF;
          box-shadow: 0px 4px 12px 0px rgba(39, 148, 248, 0.54);
          text-shadow: 0px 4px 12px rgba(39, 148, 248, 0.54);

          &:hover {
            opacity: 0.65;
          }
        }

        /*忘记密码*/
        .find_pwd {
          position: relative;
          width: auto;
          float: right;
          text-align: right;
          line-height: 20px;
          cursor: pointer;
          font-size: 14px;
          margin: 0 2% 13%;
          font-weight: 400;
          color: #0D8EFF;
        }
      }

      /*版权信息*/
      .login-footer {
        margin: 0 auto;
        width: 70%;
        text-align: center;
        color: #ccc;
      }
    }
  }
}

.login-container .login-form .el-button.is-loading:before {
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
}

/*取消微软浏览器的密码小眼睛样式*/
input[type='password']::-ms-reveal {
  display: none;
}
</style>
