<template>
  <div
    class="gg-banner"
    :class="classObject"
    @click="bannerClick"
    v-if="value"
    :style="{background: imageBackground}"
  >
    <div class="img-container">
      <blob-img
        v-if="isShowBanner"
        :src="attachment + bannerData.pictureId"
        class="avatar"
      />
    </div>
    <div class="close-icon" v-if="bannerData.closedStatus == 0" @click.stop="bannerClose">
      <img src="./assets/close.png" alt="">
    </div>
  </div>
</template>

<script>
import { BlobImg, caching } from 'hussar-base';
import { getBannerData, insertAdBrowsingHistory, closeBanner } from './api/index';
import { setExpire, getExpire } from './js/index';

export default {
  name: 'AdvertisingBanner',
  props: {
    value: {
      type: Boolean,
      default: true
    }
  },
  components: {
    BlobImg
  },
  data() {
    return {
      imageBackground: 'transparent', // 用于绑定背景色
      bannerData: {
        imageBackground: 'transparent',
        pictureId: '',
        adOutside: '0',
        adLink: '',
        closedStatus: 0
      },
      isShowBanner: false,
      attachment: '/attachment/showPicture?image='
    };
  },
  computed: {
    classObject() {
      return {
        'no-click': this.$route.query.bannerId
      };
    }
  },
  created() {
    // 路由传参里存在bannerId为预览
    if (this.$route.query.bannerId) {
      this.bannerData.pictureId = this.$route.query.bannerId;
      this.bannerData.imageBackground = caching.local.get('HussarBannerBackground');
      this.imageBackground = caching.local.get('HussarBannerBackground');
      this.isShowBanner = true;
      this.$emit('input', this.isShowBanner);
    }
  },
  mounted() {
    this.getBannerData();
  },
  methods: {
    /**
     * 查询横幅广告
     */
    getBannerData() {
      // 存在横幅并且不是预览时再去查询
      !this.$route.query.bannerId && getBannerData().then(res => {
        if (res.code === 10000 && res.success) {
          // const flag = getExpire('HussarBanner', res.data.id);
          this.bannerData = res.data;
          this.isShowBanner = !!this.bannerData.pictureId;
          this.imageBackground = res.data.imageBackground;
          this.$emit('input', this.isShowBanner);
        }
      });
    },
    /**
     * 关闭横幅向localStorage存 HussarBanner 用于判断是否显示横幅
     */
    bannerClose() {
      // setExpire('HussarBanner', this.bannerData.id);
      closeBanner({ ids: this.bannerData.id }).then((res) => {
        if (res.code === 10000) {
          this.isShowBanner = false;
          this.$emit('input', this.isShowBanner);
        }
      });
    },
    /**
     * 点击横幅跳转链接
     */
    bannerClick() {
      const param = {
        adType: '1',
        businessId: this.bannerData.id
      };
      insertAdBrowsingHistory(param);
      if (this.bannerData.adOutside === '1') {
        // 外部链接
        window.open(this.bannerData.adLink, '_blank');
      } else {
        // 内部链接
        window.location.href = this.bannerData.adLink;
      }
    }
  }
};
</script>

<style scoped lang="scss">
@import '@/styles/index/variables.scss';

.gg-banner {
  height: $base-banner-height;
  cursor: pointer;
  text-align: center;
  position: relative;
  overflow: hidden;

  .img-container {
    width: 100%;
    max-width: 1920px;
    height: 100%;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, 0);
    overflow: hidden;

    img.avatar {
      height: 100%;
      position: absolute;
      top: 0;
      left: 50%;
      transform: translate(-50%, 0);
    }
  }

  /* 关闭按钮 */
  .close-icon {
    width: 20px;
    height: 20px;
    line-height: 20px;
    border-radius: 10px;
    position: absolute;
    top: 50%;
    right: 24px;
    transform: translate(0, -50%);
    cursor: pointer;
    font-size: 12px;
    background-color: rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background-color: rgba(0, 0, 0, 0.2);
    }
  }

  &.no-click {
    pointer-events: none;
  }
}
</style>
