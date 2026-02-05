<template>
  <el-dialog
    v-if="showVersions"
    :visible.sync="showVersions"
    :close-on-click-modal="false"
    :modal-append-to-body="false"
    :modal="false"
    :destroy-on-close="true"
    class="lcdp-dialog"
    :before-close="closeDialog"
    width="450px"
  >
    <template slot="title">
      <span class="el-dialog__title" style="display: block;">{{ hussar_t({ key: 'navbar.enterP', fallbackStr: '输入密码' }) }}</span>
    </template>
    <div>
      <el-form :model="tenantForm" ref="tenantForm" @submit.native.prevent>
        <el-form-item :label-width="formLabelWidth" :label="hussar_t({ key: 'login.password', fallbackStr: '密码' })" prop="password">
          <el-input
            v-model="tenantForm.password"
            show-password
            :placeholder="hussar_t({ key: 'navbar.enterTanentPaw', fallbackStr: '请输入已选租户的密码' })"
            @keyup.enter.native="submitTenantPwd"
          />
        </el-form-item>
        <el-form-item
          :label-width="formLabelWidth"
          prop="kaptcha"
          :label="hussar_t({ key: 'login.verification', fallbackStr: '验证码' })"
          v-if="showKaptcha"
        >
          <el-input
            type="text"
            v-model="tenantForm.kaptcha"
            name="kaptcha"
            :placeholder="hussar_t({ key: 'login.enterVerification', fallbackStr: '请输入验证码' })"
            @keyup.enter.native="submitTenantPwd"
          >
            <template slot="append"><img
              style="width: 80px; height: 37px;cursor: pointer;"
              :src="kaptchaUrl"
              @click="getKaptcha"
            ></template>
          </el-input>
        </el-form-item>
        <el-form-item :label-width="formLabelWidth" prop="totp" :label="hussar_t({ key: 'login.DPassword', fallbackStr: '动态密码' })" v-if="showTotp">
          <el-input
            type="text"
            v-model="tenantForm.totp"
            name="totp"
            auto-complete="on"
            :placeholder="hussar_t({ key: 'login.enterDPassword', fallbackStr: '请输入动态密码' })"
            @keyup.enter.native="submitTenantPwd"
          />
        </el-form-item>
      </el-form>
    </div>
    <div class="editBtn-bottoms">
      <el-button @click="closeDialog" class="btn-cancel">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
      <el-button class="btn-save" type="primary" :loading="loading" @click="submitTenantPwd">{{
        hussar_t({ key: 'common.confirm', fallbackStr: '确定'})
      }}
      </el-button>
    </div>
    <div class="dialog-footer" slot="footer" />
  </el-dialog>
</template>

<script>
import { hussarAxiosRequestUtils } from 'hussar-base';
import { LoginApi } from '../../../../../../../api/loginApi';

export default {
  name: 'VersionsDialog',
  data() {
    return {
      showVersions: false,
      formLabelWidth: '132px',
      tenantForm: {
        password: '',
        kaptcha: '',
        totp: ''
      },
      kaptchaUrl: ''
    };
  },
  methods: {
    submitTenantPwd() {
      this.loading = true;
      const pwd = this.tenantForm.password;
    },
    getKaptcha() {
      hussarAxiosRequestUtils.getAction(LoginApi.getKaptchaUrl).then(res => {
        this.kaptchaUrl = window.URL.createObjectURL(res);
      });
    },
    closeDialog() {
      this.tenantForm = {
        password: '',
        kaptcha: '',
        totp: ''
      };
      this.showVersions = false;
    }
  }
};
</script>

<style scoped>

</style>
