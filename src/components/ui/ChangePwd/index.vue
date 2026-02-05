<!--修改密码，此文件暂时废弃-->
<template>
  <div class="flex flex-col drawer-height lcdp_axe jxd_additional theme-config-change-pwd">
    <div class="drawer-title-box flex flex-up-down">
      <div class="title-content">
        <div class="title-text">
          <span>{{ hussar_t({ key: 'navbar.changPass', fallbackStr: '修改密码'}) }}</span>
        </div>
      </div>
    </div>
    <div class="line" />
    <div class="form-box" style="flex-grow: 1">
      <el-form class="drawer-form" :model="form" :rules="rules" ref="pwdForm" :label-width="labelWidth">
        <el-form-item :label="hussar_t({ key: 'navbar.oldPwd', fallbackStr: '原密码'})" prop="oldP_d">
          <el-input class="jxd_ins_elInput default" v-model="form.oldP_d" show-password :placeholder="hussar_t({ key: 'navbar.enterOld', fallbackStr: '请输入原密码'})" />
        </el-form-item>
        <el-form-item :label="hussar_t({ key: 'navbar.newPwd', fallbackStr: '新密码'})" prop="newP_d">
          <el-input class="jxd_ins_elInput default" v-model="form.newP_d" show-password :placeholder="hussar_t({ key: 'navbar.enterNew', fallbackStr: '请输入新密码'})" />
        </el-form-item>
        <el-form-item :label="hussar_t({ key: 'navbar.confirmPassword', fallbackStr: '确认密码'})" prop="confirmP_d">
          <el-input class="jxd_ins_elInput default" v-model="form.confirmP_d" show-password :placeholder="hussar_t({ key: 'navbar.confirmPasswordAgain', fallbackStr: '请再次输入新密码'})" />
        </el-form-item>
      </el-form>
    </div>

    <div class="line" />
    <div class="bottom-box">
      <div class="btn-box">
        <el-button @click="cancel" class="jxd_ins_elButton default change-pwd-cancel" size="small">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
        <el-button class="jxd_ins_elButton default lay-btn button_additional" @click="save" size="small">{{ hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</el-button>
      </div>
    </div>
  </div>

</template>

<script>
// import { authorityUser } from "hussar-authorization'
import { hussarAxiosRequestUtils, HussarPasswordEncryption } from 'hussar-base';
import { userApi } from 'hussar-authorization';
import { hussar_t } from "hussar-i18n";

export default {
  data() {
    return {
      form: {
        oldP_d: '',
        newP_d: '',
        confirmP_d: ''
      },
      publicKey: '',
      loading: false,
      formLabelWidth: ''
    };
  },
  computed: {
    labelWidth() {
      return this.formLabelWidth;
    },
    // 表单验证规则
    rules() {
      const checkPwd = (rule, value, callback) => {
        if (value === '') {
          callback(new Error(hussar_t({ key: 'navbar.confirmPAgain', fallbackStr: '请再次输入密码'})));
        } else if (value !== this.form.newP_d) {
          callback(new Error(hussar_t({ key: 'navbar.Inconsistent', fallbackStr: '两次输入密码不一致'})));
        } else {
          callback();
        }
      };
      return {
        oldP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        newP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' }
        ],
        confirmP_d: [
          { required: true, message: hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { validator: checkPwd, trigger: 'blur' }
        ]
      };
    }
  },
  methods: {

    // 取 消
    cancel() {
      this.$emit('cancel');
    },

    // 保存
    save() {
      this.$refs.pwdForm.validate((valid) => {
        if (valid) {
          const submitForm = this.handleIds();
          hussarAxiosRequestUtils.postAction(userApi.AuthorityUserApi.changePwd, submitForm).then(res => {
            this.loading = false;
            const data = res.data;
            if (res.code === 10000) {
              if (data.success === true) {
                this.$message.success(hussar_t({ key: 'common.base_changedSuccessful', fallbackStr: '修改成功！'}));
                this.cancel();
              } else {
                this.editErrorMsg(data);
              }
            }
          }).catch(res => {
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
          msg = hussar_t({ key: 'resetPassword.messages.' + data.hintMark});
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

<style scoped>
.editBtn-bottoms { position: absolute;bottom: 15px;height: 46px;width: calc(100% - 40px); text-align: right;}

/* 取消按钮 */
.lcdp_axe.jxd_additional .change-pwd-cancel {
  background-color: #FFF;
  color: var(--c-themeColor);
  border: 1px solid var(--c-themeColor);
}
.lcdp_axe.jxd_additional.theme-config-change-pwd .change-pwd-cancel :hover{
  color: #fff;
}
.lcdp_axe.jxd_additional.theme-config-change-pwd .change-pwd-cancel:hover:not(.is-disabled){
  color:  #FFF !important;
}
/* 输入框字体大小 */
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep .el-input__inner{
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', Alibaba-PuHuiTi-Regular,PingFang,tahoma,'arial', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  font-size: 14px;
}
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep .drawer-form .el-input__inner:hover,
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep .drawer-form .el-input__inner:focus {
  border-color : var(--c-themeColor) !important;
}
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep .jxd_ins_elButton {
  width: 80px;
  height: 32px;
  border-radius: 3px;
  padding: 6px 6px;
  font-weight: 400;
  margin-left: 16px;
  font-size: 14px;
  line-height: 1;
}
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep  .el-form-item.is-error .el-input__inner{
  border-color: var(--c-checkBadColor);
}
.lcdp_axe.jxd_additional.theme-config-change-pwd ::v-deep  .el-form-item.is-error .el-form-item__error{
  color: var(--c-checkBadColor);
}
</style>
