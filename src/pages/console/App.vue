<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import axios from 'axios';
import { caching, hussarAxiosRequestUtils, tenantUtils } from 'hussar-base';
import { LoginApi } from '@/api/loginApi';
import { hussar_t } from 'hussar-i18n';
export default {
  name: 'App',
  created() {
    // this.getTenantType();
    this.getCslLoginConfig();
    /**
     * 兼容处理平台内 三端不同规范样式
     */
    document.documentElement.style.setProperty('--c-font-size', '14px');
    document.documentElement.style.setProperty('--c-select-row-height', '32px');
    document.documentElement.style.setProperty('--c-text-color', '#333651');
    caching.session.set('isFenBao', window.isFenBao);
  },
  computed: {
    cslLayoutImg() {
      return this.$store.state.config.cslLayoutImg;
    },
    cslLayoutBrowserName() {
      return this.$store.state.config.cslLayoutBrowserName;
    }
  },
  methods: {
    getTenantType() {
      hussarAxiosRequestUtils.getAction(LoginApi.getTenantConfig).then((res) => {
        if (res.code === 10000) {
          caching.local.set('tenantType', res.data.type);
          if (res.data.type && window.tenantType !== res.data.type) {
            console.warn(hussar_t({ key: 'axiosMsg.notMatch', fallbackStr: '前后台的租户类型不匹配' }));
          }
        }
        this.getThemeColor();
      });
    },
    getThemeColor() {
      const config = this.setTenantHeader();
      const url = process.env.VUE_APP_HUSSAR_DEFAULT_API + '/themeConfig/getThemeColor';
      axios.get(url, config).then((res) => {
        if (res.data.code === 10000) {
          const data = res.data;// 主题色
          document.documentElement.style.setProperty('--theme-login-color', data.data.$themeColor);
        }
      });
    },
    setTenantHeader() {
      let config = {};
      if (window.tenantType === 'url' || window.tenantType === 'groupingmodel') {
        const tcode = tenantUtils.getTCode();
        if (tcode) {
          config = {
            headers: {
              tcode
            }
          };
        }
        return config;
      } else if (window.tenantType === 'domain') {
        const domain = location.hostname;
        config = {
          headers: {
            domain
          }
        };
      }
      return config;
    },
    async getCslLoginConfig () {
      await this.$store.dispatch('GenerateCslLoginConfig');
      this.$nextTick(() => {
        this.setBrowserConfig();
      });
    },
    setBrowserConfig() {
      // 设置浏览器标签页标题
      if (this.cslLayoutBrowserName) {
        document.getElementById('indexTitle').innerText = this.$xss(this.cslLayoutBrowserName);
      } else {
        document.getElementById('indexTitle').innerText = this.$xss('低代码开发平台');
      }
      // 设置浏览器标签页ico
      if (this.cslLayoutImg) {
        const api = process.env.VUE_APP_HUSSAR_DEFAULT_API;
        const relationIcon = api + '/sysBaseConfigFront/showPicture?id=' + this.cslLayoutImg;
        document.getElementById('indexIcon').href = this.$xss(relationIcon);
      }
    }
  }
};
</script>
<style>
@import "~@/assets/font/font.css";
</style>
<style>
/*body{*/
/*  margin:0px;*/
/*  width:100%;*/
/*  min-width:1500px;*/
/*  max-width:100%;*/
/*  height:100%;*/
/*  background-color:#F0F0F0;*/
/*}*/
</style>
