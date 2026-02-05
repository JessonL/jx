<template>
  <div class="flex flex-col drawer-height lcdp_axe jxd_additional theme-config-set-secret">
    <div class="drawer-title-box flex flex-up-down">
      <div class="title-content">
        <div class="title-text">
          <span>{{ hussar_t({ key: 'navbar.setS', fallbackStr: '设置密保' }) }} </span>
        </div>
      </div>
    </div>
    <div class="line" />
    <div class="form-box" style="flex-grow: 1">
      <el-form :model="form" :rules="rules" ref="secretForm" class="drawer-form">
        <el-form-item :label-width="formLabelWidth" :label="hussar_t({ key: 'navbar.securityQues', fallbackStr: '密保问题' })" prop="ques">
          <el-input class="jxd_ins_elInput default" :placeholder="hussar_t({ key: 'navbar.enterSecurityQues', fallbackStr: '请输入密保问题' })" v-model.trim="form.ques" />
        </el-form-item>
        <el-form-item :label-width="formLabelWidth" :label="hussar_t({ key: 'navbar.securityAnswer', fallbackStr: '密保答案' })" prop="key">
          <el-input class="jxd_ins_elInput default" :placeholder="hussar_t({ key: 'navbar.enterSecurityAnswer', fallbackStr: '请输入密保答案' })" v-model.trim="form.key" />
        </el-form-item>
      </el-form>
    </div>

    <div class="line" />
    <div class="bottom-box">
      <div class="btn-box">
        <el-button @click="cancel" class="jxd_ins_elButton default set-secret-cancel" size="small">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
        <el-button @click="save" class="jxd_ins_elButton default lay-btn button_additional" size="small">{{ hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { hussarAxiosRequestUtils } from 'hussar-base';
import { ForgetPwdApi } from '@/api/authority/forgetPwdApi';

export default {
  data() {
    return {
      form: {
        ques: '',
        key: ''
      },
      publicKey: '',
      loading: false,
      formLabelWidth: ''
    };
  },
  computed: {
    // 表单验证规则
    rules() {
      return {
        ques: [
          { required: true, message: this.hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { max: 20, message: this.hussar_t({ key: 'common.questionLength', fallbackStr: '问题长度最多可输入20个字符' }), trigger: 'blur' }
        ],
        key: [
          { required: true, message: this.hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' }), trigger: 'blur' },
          { max: 20, message: this.hussar_t({ key: 'common.questionAnswer', fallbackStr: '问题答案最多可输入20个字符' }), trigger: 'blur' }
        ]
      };
    }
  },
  methods: {
    // 初始化组件
    initElement() {
      this.$refs.secretForm.resetFields();
    },

    // 取 消
    cancel() {
      this.$emit('cancel');
    },

    // 保存
    save() {
      this.$refs.secretForm.validate((valid) => {
        if (valid) {
          this.loading = true;
          const data = {
            pQues: this.form.ques,
            pKey: this.form.key
          };
          hussarAxiosRequestUtils.postAction(ForgetPwdApi.setSecret, data).then(res => {
            this.loading = false;
            if (res.code === 10000) {
              this.$message.success(res.msg);
              this.cancel();
            }
          }).catch(() => {
            this.loading = false;
          });
        }
      });
    }
  }

};
</script>

<style scoped>
.editBtn-bottoms { position: absolute;bottom: 15px;height: 46px;width: calc(100% - 40px); text-align: right;}

/* 取消按钮 */
.lcdp_axe.jxd_additional .set-secret-cancel {
  background-color: #FFF;
  color: var(--c-themeColor);
  border: 1px solid var(--c-themeColor);
}
.lcdp_axe.jxd_additional.theme-config-set-secret .set-secret-cancel :hover{
  color: #fff;
}
.lcdp_axe.jxd_additional.theme-config-set-secret .set-secret-cancel:hover:not(.is-disabled){
  color:  #FFF !important;
}
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep .el-input__inner{
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', Alibaba-PuHuiTi-Regular,PingFang,tahoma,'arial', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  font-size: 14px;
}
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep .drawer-form .el-input__inner:hover,
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep .drawer-form .el-input__inner:focus {
  border-color : var(--c-themeColor) !important;
}
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep .jxd_ins_elButton {
  width: 80px;
  height: 32px;
  border-radius: 3px;
  padding: 6px 6px;
  font-weight: 400;
  margin-left: 16px;
  font-size: 14px;
  line-height: 1;
}
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep  .el-form-item.is-error .el-input__inner{
  border-color: var(--c-checkBadColor);
}
.lcdp_axe.jxd_additional.theme-config-set-secret ::v-deep  .el-form-item.is-error .el-form-item__error{
  color: var(--c-checkBadColor);
}
</style>
