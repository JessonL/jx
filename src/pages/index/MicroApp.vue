<template>
  <div id="app">
    <GlobalKeepAlive :cache-key="cacheKey()">
      <router-view :key="getRouteKey()" />
    </GlobalKeepAlive>
  </div>
</template>

<script>
import { childAppHelper } from 'hussar-qiankun-helper';
import { purePath } from '@/qiankun/child/qiankun-cache';
// import { InitThemeVars } from 'ThemeBase';
import { caching, hussarAxiosRequestUtils, tenantUtils, tokenUtil } from 'hussar-base';
// window.GlobalKeepAlive = childAppHelper.GlobalKeepAlive;
// 控制台使用 window.proxy.GlobalKeepAlive
// window.proxy.GlobalKeepAlive._globalCache
export default {
  name: 'MicroApp',
  components: {
    GlobalKeepAlive: childAppHelper.GlobalKeepAlive
  },
  methods: {
    cacheKey() {
      const isRefresh = caching.local.get(window.appTabSwitchOver);
      if (!isRefresh) {
        // 如果开启缓存，返回缓存的key值，value是当前子组件实例
        if (this.$route?.meta?.keepAlive) {
          return purePath(this.$route.fullPath);
        }
      }
      // 如果不开启缓存，直接return,不缓存
    },
    getRouteKey() {
      return this.$route.fullPath;
    },
    // 加载主题配置信息
    getThemeConfigStore() {
      this.$store.dispatch('HussarThemeConfigStore/loadScheme_server').then((curScheme) => {
        if (curScheme) {
          // InitThemeVars(); // 初始化主题样式变量
        } else {
          console.log('主题样式获取异常');
        }
      }).catch((err) => {
        console.log(`主题样式获取异常${err}`);
      });
    },
    getTenantType() {
      hussarAxiosRequestUtils.getAction('/hussarBase/general/getTenantConfig').then((res) => {
        if (res.code === 10000) {
          this.getThemeConfigStore();
          caching.local.set('tenantType', res.data.type);
          caching.local.set('tenantEncryptKey', res.data.encryptKey);
        }
      });
    }
  },
  created() {
    this.getTenantType();
  }
};
</script>

<style scoped>

</style>
