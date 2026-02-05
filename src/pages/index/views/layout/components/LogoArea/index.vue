<template>
  <div style="height: 48px; float: left; background: transparent">
    <div class="logo-area1">
      <blob-img
        v-if="layoutLogo !== '' && layoutLogo !== undefined"
        :src="layoutLogo"
        alt=""
      />
      <img v-else src="@/assets/img/index/business/layout/layout-logo.png">
      <label v-if="layoutSysname !== '' && layoutSysname !== undefined">{{
        layoutSysname
      }}</label>
      <label v-else>{{ hussar_t({ key: 'navbar.workbench', fallbackStr: '统一门户' }) }}</label>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { BlobImg } from 'hussar-base';
export default {
  name: 'LogoArea',
  computed: {
    ...mapGetters(['layoutLogo', 'layoutSysname', 'layoutType'])
  },
  components: { BlobImg },
  mounted() {
    this.setLogoFontSize();
  },
  methods: {
    // 处理logo右侧系统名称字数较多的情况
    setLogoFontSize() {
      let logoFontSize = '24px';
      if (this.layoutSysname.length > 4 && this.layoutType === '1' && this.layoutSysname.length <= 6) {
        logoFontSize = '22px';
      } else if (this.layoutSysname.length > 6 && this.layoutType === '1' && this.layoutSysname.length < 9) {
        logoFontSize = '16px';
      } else if (this.layoutSysname.length >= 9 && this.layoutType === '1') {
        logoFontSize = '14px';
      }
      document.documentElement.style.setProperty(
        '--logo-font-size',
        logoFontSize
      );
    }
  }
};
</script>

<style scoped lang="scss">
.logo-area1 {
  overflow: hidden;
  float: left;
  height: 100%;
  display: flex;
  align-items: center;
  img,
  blob-img {
    background-color: unset !important;
    border: unset !important;
    min-width: 40px;
    max-width: 40px;
    height: auto;
    margin: 0 5px 0 31px;
    color: #ffffff;
  }
  label {
    font-size: var(--logo-font-size);
    font-weight: 700;
    text-align: left;
    margin-left: 4px;
    color: #ffffff;
    line-height: 33px;
    white-space: nowrap
  }
  i {
    color: #ffffff;
    font-size: 40px;
    margin: 0 8px 0 31px;
  }
}
</style>
