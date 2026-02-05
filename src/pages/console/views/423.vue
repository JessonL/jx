<template>
  <div class="http423">
    <div class="box-423">
      <img class="pic-423__parent" src="@/assets/img/423_images/console423.png" alt="423">
      <div class="content-423">
        <p class="err-423">{{ hussar_t({ key: 'common.423', fallbackStr: '页面423错误，已超过试用请求次数'}) }}</p>
        <p class="message-423">{{ hussar_t({ key: 'common.error423', fallbackStr: '开发环境可重启后继续使用，生产或测试环境可到金企信轻骑兵微应用申请授权'}) }}</p>
      </div>
      <el-button @click="skip" type="primary" class="btn-reset">{{ hussar_t({ key: 'consoleView.apply', fallbackStr: '申请授权'}) }}</el-button>
    </div>
    <div id="right-tips">
      <div id="tips">
        <div class="icon-tel" />
        <div>{{ hussar_t({ key: 'pageIndex.support', fallbackStr: '售前支持'}) }}</div>
      </div>
      <div id="tips-list">
        <ul>
          <li v-for="(item,key) in list" :key="key">{{ item.name }}&nbsp;{{ item.telephone }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { license } from 'hussar-operations';
import { hussarAxiosRequestUtils } from 'hussar-base';
import { hussar_t } from 'hussar-i18n';
export default {
  name: 'Page404',
  data() {
    return {
      list: []
    };
  },
  computed: {
    message() {
      return hussar_t({ key: 'pageIndex.messageLog', fallbackStr: '网管说这个页面你不能进......' });
    }
  },
  mounted() {
    this.getContact();
  },
  methods: {
    skip() {
      this.$router.push({
        path: '/license'
      });
    },
    getContact() {
      hussarAxiosRequestUtils.getAction(license.LicenseApi.getContact).then(res => {
        if (res.code === 10000) {
          this.list = res.data;
        }
      });
    }
  }

};

</script>

<style scoped lang="scss">
  .http423{
      height: 100%;
      background: #FFFFFF;
      box-shadow: 0 1px 5px 0 #121d6a33;
      border-radius: 4px;

      .box-423 {
        display: flex;
        height: 100%;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .content-423 {
          margin: 24px 0 24px 36px;

          .err-423 {
            font-weight: 400;
            font-size: 14px;
            color: #A7A7A7;
            padding: 0 0 8px;
          }

          .message-423 {
            font-weight: 400;
            font-size: 12px;
            color: #D1D1D1;
          }
        }
      }
    }
</style>
<style>
    /* 右侧售前联系人样式*/
    #right-tips{
        right: 50px;
        bottom: 200px;
        position: fixed;
    }
    #tips{
        width: 40px;
        height: 134px;
        padding: 15px 10px;
        background: #2794F8;
        color: #fff;
        font-size: 16px;
        line-height: 20px;
        border-radius: 4px;
        box-sizing: border-box;
    }
    #tips-list{
        position: fixed;
        right: 90px;
        bottom: 210px;
        display: none;
        width: 182px;
        height: 115px;
    }
    #right-tips>#tips-list>ul{
        position: fixed;
        right: 100px;
        bottom: 210px;
        display: none;
        width: 202px;
        height: 94px;
        background: rgba(255,255,255,1);
        box-shadow: 0px 0px 5px 0px rgba(51,51,51,0.15);
        border: 1px solid rgba(232,232,232,1);
        list-style: none;
        padding: 10px 15px;
        box-sizing: border-box;
    }
    #right-tips>#tips-list>ul:after {
        position: absolute;
        display: inline-block;
        top: 40px;
        left: 195px;
        width: 0;
        height: 0px;
        content: '';
        border-style: solid;
        border-width: 5px;
        border-color: #fff #fff transparent transparent;
        transform: rotate(45deg);
        box-shadow: 1px -1px 1px #ccc;
    }
    #right-tips>#tips-list>ul>li{
        width: 172px;
        height: 36px;
        line-height: 36px;
        text-align: center;
    }
    #right-tips:hover>#tips-list, #right-tips:hover>#tips-list>ul{
        display: block;
    }
    #right-tips .icon-tel{
        width: 14px;
        height: 14px;
        background: url(~@/assets/img/403_images/icon-telephone.png) no-repeat;
        margin-bottom: 10px;
    }
    #right-tips>#tips-list>ul>li:hover{
        background: rgba(246,247,249,1);
        color: #2794F8;
    }
    #tips:hover{
        background: #44A5FF;
    }
</style>
