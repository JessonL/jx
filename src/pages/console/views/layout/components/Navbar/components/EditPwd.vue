<template>
  <base-drawer
    ref="drawerRef"
    v-if="showDrawer"
    :visible.sync="showDrawer"
    :open-type="openType"
    :close-on-press-escape="!firstEditPwd"
  >
    <template #title>
      <div class="title-content">
        <div class="title-text">
          <span>{{ hussar_t({ key: 'navbar.changPass', fallbackStr: '修改密码' }) }}</span>
        </div>
      </div>
    </template>
    <template #content>
      <el-form class="drawer-form" :model="form" :rules="rules" ref="form">
        <el-form-item :label="hussar_t({ key: 'navbar.oldPwd', fallbackStr: '原密码' })" prop="oldP_d">
          <el-input class="jxd_ins_elInput default" v-model.trim="form.oldP_d" :type="isShowOldPwd ? 'text':'password'" :placeholder="hussar_t({ key: 'navbar.enterOld', fallbackStr: '请输入原密码' })">
            <i
              slot="suffix"
              :class="['font_family', isShowOldPwd?'icon-hussar_show':'icon-hussar_hidden']"
              style="cursor: pointer"
              @click="isShowOldPwd = !isShowOldPwd"
            />
          </el-input>
        </el-form-item>
        <el-form-item :label="hussar_t({ key: 'navbar.newPwd', fallbackStr: '新密码' })" prop="newP_d">
          <el-input class="jxd_ins_elInput default" v-model.trim="form.newP_d" :type="isShowNewPwd ? 'text':'password'" :placeholder="hussar_t({ key: 'navbar.enterNew', fallbackStr: '请输入新密码' })">
            <i
              slot="suffix"
              :class="['font_family', isShowNewPwd?'icon-hussar_show':'icon-hussar_hidden']"
              style="cursor: pointer"
              @click="isShowNewPwd = !isShowNewPwd"
            />
          </el-input>
        </el-form-item>
        <el-form-item :label="hussar_t({ key: 'navbar.confirmPassword', fallbackStr: '确认密码' })" prop="confirmP_d">
          <el-input class="jxd_ins_elInput default" v-model.trim="form.confirmP_d" :type="isShowConfirmPassword ? 'text':'password'" :placeholder="hussar_t({ key: 'navbar.confirmPasswordAgain', fallbackStr: '请再次输入新密码' })">
            <i
              slot="suffix"
              :class="['font_family' ,isShowConfirmPassword?'icon-hussar_show':'icon-hussar_hidden']"
              style="cursor: pointer"
              @click="isShowConfirmPassword = !isShowConfirmPassword"
            />
          </el-input>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <el-button @click="closeDrawer" class="drawer-btn-cancel" size="small" v-if="!firstEditPwd">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
      <el-button class="drawer-btn-save" @click="saveDrawer" size="small" type="primary" :loading="loading">{{ hussar_t({ key: 'common.confirm', fallbackStr: '确定'}) }}</el-button>
    </template>
  </base-drawer>
</template>

<script>
import { hussarAxiosRequestUtils, HussarPasswordEncryption } from 'hussar-base';
import { userApi } from 'hussar-authorization';
import { baseDrawer } from 'hussar-common';
import { hussar_t } from 'hussar-i18n';

export default {
  name: 'EditPwd',
  data() {
    return {
      openType: 'isEdit',
      showDrawer: false,
      form: {
        oldP_d: '',
        newP_d: '',
        confirmP_d: ''
      },
      publicKey: '',
      loading: false,
      firstEditPwd: false,
      isShowConfirmPassword: false,
      isShowNewPwd: false,
      isShowOldPwd: false
    };
  },
  components: {
    baseDrawer
  },
  computed: {
    // 表单验证规则
    rules() {
      const validatePass = (rule, value, callback) => {
        if (this.form.confirmP_d !== '') {
          this.$refs.form.validateField('confirmP_d');
        }
        callback();
      };
      const checkPwd = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(hussar_t({ key: 'navbar.confirmPAgain', fallbackStr: '请再次输入密码' })));
        } else if (value !== this.form.newP_d) {
          callback(new Error(hussar_t({ key: 'navbar.Inconsistent', fallbackStr: '两次输入密码不一致' })));
        } else {
          callback();
        }
      };
      return {
        oldP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        newP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { validator: validatePass, trigger: 'blur' }
        ],
        confirmP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { validator: checkPwd, trigger: 'blur' }
        ]
      };
    }
  },
  methods: {
    openDrawer(value) {
      this.firstEditPwd = value;
      this.showDrawer = true;
    },
    closeDrawer() {
      this.showDrawer = false;
      Object.assign(this.$data, this.$options.data());
    },
    saveDrawer() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.loading = true;
          const submitForm = this.handleIds();
          hussarAxiosRequestUtils.postAction(userApi.AuthorityUserApi.changePwd, submitForm).then(res => {
            this.loading = false;
            const data = res.data;
            if (res.code === 10000) {
              if (data.success === true) {
                this.$message.success(hussar_t({ key: 'common.base_changedSuccessful', fallbackStr: '修改成功！' }));
                this.closeDrawer();
              } else {
                this.editErrorMsg(data);
              }
            }
          }).catch(() => {
            this.loading = false;
          });
        }
      });
    },
    editErrorMsg(data) {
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
          // 按等级规则提示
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
      } else if (data.error === 'resetFailPwdNotSame') {
        msg = hussar_t({ key: 'common.updateFailPwdNotSame', fallbackStr: '修改失败！（两次输入的密码不一致！）' });
      } else if (data.error === 'updateFailPwdNotUser') {
        msg = hussar_t({ key: 'common.updateFailPwdNotUser', fallbackStr: '修改失败！（密码包含用户名！）' });
      } else if (data.error === 'updateFailPwdNotOld') {
        msg = hussar_t({ key: 'common.updateFailPwdNotOld', fallbackStr: '修改失败！（原密码输入错误！）' });
      } else if (data.error === 'updateFailPwdNotDefault') {
        msg = hussar_t({ key: 'common.updateFailPwdNotDefault', fallbackStr: '修改失败！（新密码不能和默认密码相同！）' });
      } else if (data.error === 'updateFail') {
        msg = hussar_t({ key: 'common.updateFail1', fallbackStr: '修改失败！（新密码不能和前' }) + data.repeatTime + hussar_t({ key: 'common.base_updateFail2', fallbackStr: '次的密码相同）' });
      } else {
        msg = hussar_t({ key: 'common.operation UnSuccessful', fallbackStr: '操作失败！' });
      }
      this.$message.error({ dangerouslyUseHTMLString: true, message: '<span>' + msg + '</span>' });
    },
    handleIds() {
      // 密码加密
      const passwordEncryption = new HussarPasswordEncryption();
      return {
        oldPwd: passwordEncryption.encrypt(this.form.oldP_d),
        newPwd: passwordEncryption.encrypt(this.form.newP_d),
        confirmPwd: passwordEncryption.encrypt(this.form.confirmP_d)
      };
    }
  }
};
</script>

<style scoped lang="scss">
.drawer-form {
  :deep(.el-input) .el-input__suffix-inner {
    line-height: 32px;
  }
}
</style>
