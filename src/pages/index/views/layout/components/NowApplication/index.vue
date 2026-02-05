<template>
  <div class="apply">
    <div
      class="svg-div"
      :style="{ backgroundColor: appInfo.appIconColor }"
      v-if="appInfo.appIconType === '1'"
    >
      <svg-icon
        :icon-class="appInfo.appIcon"
        class="apply-icon"
      />
    </div>
    <blob-img
      v-else-if="appInfo.appIcon"
      class="svg-div"
      :src="'/attachment/showPicture?image=' + appInfo.appIcon"
    />

    <span class="apply-name">{{ appName }}</span>
    <div
      v-if="appInfo.appStatus === '0'"
      class="deactivate"
    >
      已停用
    </div>
  </div>
</template>

<script>
import { SvgIcon } from 'hussar-icon';
import { mapGetters } from 'vuex';
import { BlobImg } from 'hussar-base';
import { safeParseJson } from '@hussar/toolbox';

export default {
  name: 'NowApplication', // 当前应用
  components: {
    SvgIcon,
    BlobImg,
  },
  computed: {
    ...mapGetters(['appInfo']),
    appName() {
      const i18nKeys = safeParseJson(this.appInfo.i18nKeys, {});
      return this.hussar_t({ key: i18nKeys.appName, fallbackStr: this.appInfo.appName });
    },
  },
};
</script>

<style lang="scss" scoped>
.apply {
  display: flex;
  align-items: center;
  padding-left: 7px;

  .svg-div {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;

    .apply-icon {
      width: 16px;
      height: 16px;
      fill: currentColor;
      color: #fff;
    }
  }

  .apply-name {
    padding-left: 7px;
    font-weight: 700;
    font-size: 18px;
    color: #ffffff;
  }
  .deactivate {
    font-size: 12px;
    color: #fff;
    background-color: #ff4d4f;
    border-radius: 9px;
    height: 18px;
    line-height: 18px;
    padding: 0 8px;
    flex: 0 0 36px;
    margin-left: 2px;
    border: 1px solid #fff;
    box-sizing: content-box;
  }
}
</style>
