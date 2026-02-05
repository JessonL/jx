<template>
  <div class="jxd-ndcp-page-news">
    <van-swipe :autoplay="3000">
      <van-swipe-item v-for="item in list" :key="item.id">
        <img :src="item.src" />
      </van-swipe-item>
    </van-swipe>
  </div>
</template>
<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "JXDNExtPageNews",
  setup() {
    const list = [
      {
        id: 0,
        src: "//www.jxdinfo.com/r/cms/www/default/images/zhscgb.png",
        title: "“智慧识才”干部大数据分析系统",
        subtitle: "入选《2023爱分析·央国企数字化实践报告》",
      },
      {
        id: 1,
        src: "//www.jxdinfo.com/r/cms/www/default/images/more.png",
        title: "轻骑兵低代码开发平台",
        subtitle:
          "入选《Market Insight：中国低代码/零代码市场发展洞察（2023）》",
      },
      {
        id: 3,
        src: "//www.jxdinfo.com/r/cms/www/default/images/index_banner01.png",
        title: "用数字技术助力中国企业腾飞",
        subtitle: "做行业领先的数字化解决方案供应商",
        color: "#000e7a",
      },
    ];
    return {
      list,
    };
  },
});
</script>
<style lang="scss" scoped>
.jxd-ndcp-page-news {
  width: 100%;
  .van-swipe {
    height: 200px;
  }
  .van-swipe-item {
    img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
