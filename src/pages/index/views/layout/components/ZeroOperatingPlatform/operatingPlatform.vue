<template>
  <div class="portal-panel">
    <el-row class="portal-inner" :gutter="16">
      <el-col :span="18" class="portal-panel__left">
        <el-row :gutter="16" class="portal-panel__row row-top">
          <el-col :span="8" class="personal-matters-comp">
            <div class="component-item">
              <personal-matters-comp />
            </div>
          </el-col>
          <el-col :span="16" class="message-comp">
            <div class="component-item">
              <message-comp />
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16" class="portal-panel__row row-center">
          <el-col :span="24" class="common-applications-comp">
            <div class="component-item">
              <common-applications-comp />
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16" class="portal-panel__row row-bottom">
          <el-col :span="24" class="all-applications-comp">
            <div class="component-item">
              <all-applications-comp />
            </div>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="6" class="portal-panel__right">
        <div class="component-item">
          <meeting-comp :is-business="true" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { meetingComp, commonApplicationsComp, allApplicationsComp, personalMattersComp, messageComp } from 'hussar-config';

export default {
  name: 'OperatingPlatform',
  components: {
    meetingComp,
    messageComp,
    commonApplicationsComp,
    allApplicationsComp,
    personalMattersComp
  },
  data() {
    return {
      defaultWelcomeConf: {},
      showChangePage: '',
      welcomeBgId: 0,
      welcomeBg: 0
    };
  },
  computed: {
  },
  methods: {
    compHeight(comRow, index, listLength) {
      const rate = comRow / 6 * 100;
      if (index === listLength - 1) {
        return `${rate}%`;
      }
      return `calc(${rate}% - 16px)`;
    }
  }
};
</script>

<style scoped lang="scss">
::v-deep .portal-notice .title{
  border: 0;
}
.component-item {
  margin-bottom: 16px;
  background: #fff;
  border-radius: 4px;
  height: 100%;
}
.component-item:last-child {
  margin-bottom: 0;
}
.display-no {
  display: none;
}
.bgImg{
  float: right;
  position: absolute;
  width: 100%;
  height: 100%;
}

.portal-panel{
  height: calc(100% - 24px);
  margin: 12px;
  overflow:hidden;
  &__left{
    height: 836px;
   .el-col{
      height: 100%;
    }
  }
  &__right{
    height: 836px;
  }
  .row-top{
    height: 268px;
    margin-bottom: 16px;
  }
  .row-center{
    height: 197px;
    margin-bottom: 16px;
  }
  .row-bottom{
    height: 339px;
  }
}
</style>
