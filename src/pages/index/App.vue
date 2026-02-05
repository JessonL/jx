<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import { caching, hussarAxiosRequestUtils, tenantUtils, tokenUtil } from 'hussar-base';
import store from '@/pages/index/store';
import { InitThemeVars } from 'ThemeBase';
import { LoginApi } from '@/api/loginApi';
import { emitThemeChange } from '@/qiankun/main/themeHelper';
import debounce from 'lodash/debounce';
export default {
  name: 'App',
  methods: {
    // 加载主题配置信息
    getThemeConfigStore() {
      store.dispatch('HussarThemeConfigStore/loadScheme_server').then((curScheme) => {
        if (curScheme) {
          //  发消息给子应用要切换成哪个主题（子应用不是轻骑兵平台的时候，换肤用）
          emitThemeChange(curScheme);
          InitThemeVars(); // 初始化主题样式变量
        } else {
          console.log('主题样式获取异常');
        }
      }).catch((err) => {
        console.log(`主题样式获取异常${err}`);
      });
    },

    checkIsNameDiff(path, name) {
      name = decodeURI(name);
      this.$store.commit('tagsView/UPDATE_VISITED_VIEW_NAME', {
        path,
        name
      });
    },
    getTenantType() {
      hussarAxiosRequestUtils.getAction(LoginApi.getTenantConfig).then((res) => {
        if (res.code === 10000) {
          caching.local.set('tenantType', res.data.type);
          if (res.data.type && window.tenantType !== res.data.type) {
            console.warn('前后台的租户类型不匹配');
          }
        }
        this.getThemeConfigStore();
      });
    },
    // webpack热更新警告打印
    consoleHotUpdateWarn() {
      console.warn('发生了webpack热更新，页面缓存失效');
    }
  },
  mounted() {
    const consoleWarn = debounce(this.consoleHotUpdateWarn, 3000);
    window.addEventListener('message', (e) => {
      const trustedOrigins = location.origin;
      if (e.origin === trustedOrigins && e.data && e.data.name && e.data.path) {
        this.$store.dispatch('GenerateRoutes', null).then(() => { // 根据roles权限生成可访问的路由表
          const name = e.data.name;
          const path = e.data.path;
          this.checkIsNameDiff(path, name);
        });
      }
      // const isWebpackOk = e.data?.type === 'webpackOk';
      // console.log(e);
      // 判断是否从iframe来的消息 如果是从iframe的消息就
      // const fromIframe = !!e.source?.parent;
      // 如果是webpack发生了热更新，清除缓存
      // if (isWebpackOk && !fromIframe) {
      //   this.$store.dispatch('tagsView/delAllCachedViews');
      //   console.warn('发生了webpack热更新，页面缓存失效');
      // }
      this.$store.dispatch('tagsView/delAllCachedViews');
      consoleWarn();
    });
  },
  created() {
    this.getTenantType();
    /**
     * 兼容处理平台内 三端不同规范样式
     */
    document.documentElement.style.setProperty('--c-font-size', '14px');
    document.documentElement.style.setProperty('--c-select-row-height', '32px');
    document.documentElement.style.setProperty('--c-text-color', '#262626');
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
