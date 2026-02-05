<template>
  <div class="pwdMain theme-forgetPwd">
    <el-row class="form">

      <el-col :offset="8" :span="8">

        <div v-if="isShow.div1">
          <el-form :model="form1" :rules="rules" ref="accountForm">
            <el-form-item :label-width="labelWidth" :label="hussar_t({ key: 'navbar.loginAccount', fallbackStr: '登录账号' })" prop="account">
              <el-input :placeholder="hussar_t({ key: 'userManage.loginText', fallbackStr: '请输入登录账号' })" v-model.trim="form1.account" />
            </el-form-item>
            <el-form-item :label-width="labelWidth" :label="hussar_t({ key: 'login.verification', fallbackStr: '验证码' })" prop="kaptcha">
              <el-input
                type="text"
                v-model="form1.kaptcha"
                name="kaptcha"
                :placeholder="hussar_t({ key: 'login.enterVerification', fallbackStr: '请输入验证码' })"
                @blur="checkKaptcha()"
              >
                <template slot="append"><img
                  style="width: 80px; height: 34px;cursor: pointer;"
                  :src="kaptchaUrl"
                  @click="getKaptcha"
                ></template>
              </el-input>

            </el-form-item>
            <div class="editBtn-bottoms">
              <el-button @click="cancel" class="forgetPaw btn-cancel forgetPwd-cancel">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
              <el-button @click="stepOne" class="forgetPaw-save btn-save forgetPwd-save" type="primary" style="margin-left: 10px">{{ hussar_t({ key: 'login.forgetPwd.next', fallbackStr: '下一步'}) }}</el-button>
            </div>
          </el-form>
        </div>

        <div v-if="isShow.div2">
          <el-form :model="form2" :rules="rules" ref="answerForm">
            <el-form-item :label-width="labelWidth" :label="hussar_t({ key: 'login.forgetPwd.question', fallbackStr: '问题'})">
              <el-input disabled :placeholder="hussar_t({ key: 'login.forgetPwd.enterQuestion', fallbackStr: '请输入问题'})" v-model="form2.question" />
            </el-form-item>
            <el-form-item :label-width="labelWidth" :label="hussar_t({ key: 'login.forgetPwd.answer', fallbackStr: '答案'})" prop="answer">
              <el-input :placeholder="hussar_t({ key: 'login.forgetPwd.enterAnswer', fallbackStr: '请输入答案'})" v-model.trim="form2.answer" />
            </el-form-item>
            <div class="editBtn-bottoms">
              <el-button @click="cancel" class="forgetPaw btn-cancel forgetPwd-cancel">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
              <el-button @click="stepTwo" class="forgetPaw-save btn-save forgetPwd-save" type="primary" style="margin-left: 10px">{{ hussar_t({ key: 'login.forgetPwd.next', fallbackStr: '下一步'}) }}</el-button>
            </div>
          </el-form>
        </div>

        <div v-if="isShow.div3">
          <el-form :model="form3" :rules="rules" ref="pwdForm">
            <el-form-item :label-width="labelWidth2" :label="hussar_t({ key: 'login.forgetPwd.newPwd', fallbackStr: '新密码'})" prop="newP_d">
              <el-input :placeholder="hussar_t({ key: 'login.forgetPwd.enterNewPwd', fallbackStr: '请输入新密码'})" show-password v-model="form3.newP_d" />
            </el-form-item>
            <el-form-item :label-width="labelWidth2" :label="hussar_t({ key: 'login.forgetPwd.confirmPwd', fallbackStr: '确认密码'})" prop="checkP_d">
              <el-input :placeholder="hussar_t({ key: 'login.forgetPwd.enterConfirmPwd', fallbackStr: '请输入确认密码'})" show-password v-model="form3.checkP_d" />
            </el-form-item>
            <div class="editBtn-bottoms">
              <el-button @click="cancel" class="forgetPaw btn-cancel forgetPwd-cancel">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
              <el-button @click="stepThree" class="forgetPaw-save btn-save forgetPwd-save" type="primary" style="margin-left: 10px">{{ hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</el-button>
            </div>
          </el-form>
        </div>

      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getQues, checkAnswer, resetPwd } from '@/api/authority/forgetPwd';
import { hussarAxiosRequestUtils, HussarPasswordEncryption, tenantUtils } from 'hussar-base';
import { ForgetPwdApi } from '@/api/authority/forgetPwdApi';
import { LoginApi } from '@/api/loginApi';
import { v1 as uuid } from 'uuid';
import { hussar_t } from 'hussar-i18n';
export default {
  name: 'ForgetPwd',
  data() {
    return {
      kaptchaUrl: '',
      isShow: {
        div1: true,
        div2: false,
        div3: false
      },
      form1: {
        account: '',
        kaptcha: '',
        kaptchasuffix: ''
      },
      form2: {
        userId: '',
        question: '',
        answer: ''
      },
      form3: {
        newP_d: '',
        checkP_d: ''
      },
      publicKey: '',
      loading: false,
      labelWidth2: '146px'
    };
  },
  computed: {
    labelWidth() {
      return hussar_t({ key: 'organRule.formLabelWidth', fallbackStr: '120px' });
    },
    // 表单验证规则
    rules() {
      const validatePass = (rule, value, callback) => {
        if (this.form3.checkP_d !== '') {
          this.$refs.pwdForm.validateField('checkP_d');
        }
        callback();
      };
      const checkPwd = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(hussar_t({ key: 'navbar.confirmPAgain', fallbackStr: '请再次输入密码' })));
        } else if (value !== this.form3.newP_d) {
          callback(new Error(hussar_t({ key: 'navbar.Inconsistent', fallbackStr: '两次输入密码不一致' })));
        } else {
          callback();
        }
      };
      return {
        account: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        kaptcha: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        answer: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        newP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { validator: validatePass, trigger: 'blur' }
        ],
        checkP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { validator: checkPwd, trigger: 'blur' }
        ]
      };
    }
  },
  created() {
    this.getKaptcha();
  },
  methods: {
    checkKaptcha() {
      if (this.form1.kaptcha === '') {
        this.$message.error(hussar_t({ key: 'login.verificationNotNull', fallbackStr: '验证码不能为空！' }));
      }
    },
    getKaptcha() {
      const api = window.baseUrl;
      const randomUuid = uuid();
      this.form1.kaptchasuffix = randomUuid;
      this.kaptchaUrl = api + LoginApi.getKaptchaUrl + '?t=' + new Date().getTime() + '&kaptchasuffix=' + randomUuid;
    },
    // 第一步，查询此用户的密保
    stepOne() {
      this.$refs.accountForm.validate((valid) => {
        if (valid) {
          hussarAxiosRequestUtils.getAction(ForgetPwdApi.getQuesByKaptcha, { userAccount: this.form1.account, kaptcha: this.form1.kaptcha, kaptchasuffix: this.form1.kaptchasuffix }).then(res => {
            if (res.code === 10000) {
              this.form2 = res.data;
              this.hideAll();
              this.isShow.div2 = true;
            }
          }).catch(() => {
            this.getKaptcha();
          });
        }
      });
    },

    // 第二步，验证用户输入的密保答案是否正确
    stepTwo() {
      this.$refs.answerForm.validate((valid) => {
        if (valid) {
          hussarAxiosRequestUtils.postAction(ForgetPwdApi.checkAnswer, this.form2).then(res => {
            if (res.code === 10000) {
              this.$message.success(hussar_t({ key: 'login.forgetPwd.VerificationSuccess', fallbackStr: '验证通过，请设置您的新密码！' }));
              this.hideAll();
              this.isShow.div3 = true;
            }
          });
        }
      });
    },

    // 第三步，设置新密码
    stepThree() {
      this.$refs.pwdForm.validate((valid) => {
        if (valid) {
          const passwordEncryption = new HussarPasswordEncryption();
          const data = {
            userAccount: this.form2.userAccount,
            newPwd: passwordEncryption.encrypt(this.form3.newP_d),
            checkPwd: passwordEncryption.encrypt(this.form3.checkP_d)
          };
          hussarAxiosRequestUtils.postAction(ForgetPwdApi.resetPwd, data).then(res => {
            this.loading = false;
            const data = res.data;
            if (res.code === 10000) {
              if (data.success === true) {
                this.$message.success(hussar_t({ key: 'login.forgetPwd.resetPwdSuccess', fallbackStr: '密码重置成功！' }));
                this.cancel();
              } else {
                this.resetErrorMsg(res.data);
              }
            }
          }).catch(res => {
            this.loading = false;
          });
        }
      });
    },
    resetErrorMsg(data) {
      let msg = '';
      // 不符合密码规则
      if (data.error === 'unmatchedHintMark') {
        // 是否是自定义的规则
        // 默认提示
        if (data.hintMark === 'defaultRule') {
          msg = hussar_t({ key: 'resetPassword.messages.' + data.hintMark });
        } else if ((data.hintMark === 'customRule')) {
          // 自定义提示
          msg = data.msg;
        } else {
          const pwdRule = data.pwdRule;
          const ruleArr = pwdRule.split(',');
          // 最小长度
          const minLength = ruleArr[0];
          // 最大长度
          const maxLength = ruleArr[1];
          // 密码等级
          const level = ruleArr[2];
          msg = hussar_t({ key: 'resetPassword.messages.customRuleMinLen', fallbackStr: '密码最小不能小于' }) + minLength +
            hussar_t({ key: 'resetPassword.messages.customRuleMaxLen', fallbackStr: '位，最大不能大于' }) + maxLength +
          hussar_t({ key: 'resetPassword.messages.customRuleLevel', fallbackStr: '位，强度需高于级别' }) + level +
          hussar_t({ key: 'resetPassword.messages.customRuleReq', fallbackStr: '要求!' });
          switch (parseInt(level)) {
            case 1:
              msg += '  <br>' + hussar_t({ key: 'resetPassword.messages.customLevelOne', fallbackStr: '级别1：密码只由数字、小写字母、大写字母或其它特殊符号当中的一种组成。' });
              break;
            case 2:
              msg += '  <br>' + hussar_t({ key: 'resetPassword.messages.customLevelTwo', fallbackStr: '级别2：密码由数字、小写字母、大写字母或其它特殊符号当中的两种组成。' });
              break;
            case 3:
              msg += '  <br>' + hussar_t({ key: 'resetPassword.messages.customLevelThree', fallbackStr: '级别3：密码由数字、小写字母、大写字母或其它特殊符号当中的三种以上组成。' });
              break;
            default:
              break;
          }
        }
      } else if (data.msg === 'updateFailPwdNotUser') {
        msg = hussar_t({ key: 'common.updateFailPwdNotUser', fallbackStr: '修改失败！（密码包含用户名！）' });
      } else if (data.msg === 'pwdNotSame') {
        msg = hussar_t({ key: 'common.pwdNotSame', fallbackStr: '两次输入的密码不一致！' });
      } else if (data.error === 'resetFail') {
        msg = hussar_t({ key: 'login.forgetPwd.newPwdNoRepeat1', fallbackStr: '新密码不能和前' }) + data.repeatTime + hussar_t({ key: 'login.forgetPwd.newPwdNoRepeat2', fallbackStr: ' 次的密码一样！' });
      } else {
        msg = hussar_t({ key: 'common.operation.UnSuccessful', fallbackStr: '操作失败！' });
      }
      this.$message.error({ dangerouslyUseHTMLString: true, message: '<span>' + msg + '</span>' });
    },

    // 取消
    cancel() {
      const tcodeInUrl = tenantUtils.getTCodeFromURL();
      let path = '/login';
      if (tcodeInUrl) {
        path = path + '?tcode=' + tcodeInUrl;
      }
      this.$router.push({
        path
      });
    },

    // 隐藏所有的div
    hideAll() {
      this.isShow = {
        div1: false,
        div2: false,
        div3: false
      };
    }
  }

};
</script>

<style scoped>
    .editBtn-bottoms {
        bottom: 4px;
        right: 33%;
        height: 46px;
        text-align: center;
    }

    .el-form-item__content .el-input-group {
      width: 100%;
    }

    .form {
        padding-top: 20%
    }

    .pwdMain {
        background: #F6F7F9;
        height: 100%
    }

    .el-col-offset-8 {
    }
    .forgetPaw{padding: 0 10px; line-height: unset; width: 68px}
    .forgetPaw-save{width: 68px; padding: 0 8px; line-height: unset; border: unset; background-color: var(--c-themeColor) !important;color: #fff}

    .theme-forgetPwd .forgetPwd-save:focus, .theme-forgetPwd .forgetPwd-save:hover {
        background-color: var(--c-themeColor) !important;
        opacity: 0.65;
    }
    .theme-forgetPwd .forgetPwd-cancel {
        background-color: #FFF;
        color: #878787;
    }
    .theme-forgetPwd .forgetPwd-cancel:focus, .theme-forgetPwd .forgetPwd-cancel:hover {
        border-color: var(--c-themeColor) !important;
        color: var(--c-themeColor) !important;
    }
    .theme-forgetPwd :deep(.el-input__inner):hover, .theme-forgetPwd :deep(.el-input__inner):focus {
        border-color: var(--c-themeColor) !important;
    }
</style>
