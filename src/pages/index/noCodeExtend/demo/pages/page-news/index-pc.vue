<template>
  <div class="jxd-ndcp-page-news">
    <el-carousel :interval="5000" arrow="always">
      <el-carousel-item v-for="item in list" :key="item.id">
        <!-- <h3>{{ item }}</h3> -->
        <div class="new-item">
          <img :src="item.src" />
          <div
            class="news-text"
            :style="{ color: item.color ? item.color : '#fff' }"
          >
            <span class="title">{{ item.title }}</span>
            <span class="subtitle">{{ item.subtitle }}</span>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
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
  .el-carousel__item {
    text-align: center;
    // position: relative;
    .new-item {
      height: 100%;
      width: 100%;
      position: relative;
    }
    img {
      height: 100%;
      width: 100%;
    }
    .news-text {
      text-align: left;
      position: absolute;
      left: 10%;
      top: 30%;
      display: flex;
      flex-direction: column;
      color: #fff;
      .title {
        display: block;
        font-size: 26px;
        font-weight: bold;
        margin-bottom: 20px;
      }
    }
  }

  .el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
  }

  .el-carousel__item:nth-child(2n + 1) {
    background-color: #d3dce6;
  }
}
</style>
