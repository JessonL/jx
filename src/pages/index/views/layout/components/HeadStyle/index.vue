<template>
  <div
    class="navbar business-navbar"
    :class="{'changzi':layoutConfigActive === '0' || layoutConfigActive === '2','leftRightHead':layoutConfigActive === '1'}"
  >
    <!--    <div class="sys-opt">-->
    <!--      <a :href="indexHref" target="_blank"><div class="enterUser"><i class="showHelp font_family icon-qqb-enter-the-portal" />访问控制台</div></a>-->
    <!--    </div>-->

    <!-- <el-tooltip class="item" effect="light" content="切换租户" placement="bottom" v-if="showTenant">
      <div class="changeTenant" @click="openTenantDialog" v-if="showTenant" />
    </el-tooltip>
    <head-right />
    </el-tooltip> -->
    <!-- 切换租户 -->
    <div class="navbar-right" v-if="tenantEnable">
     <div class='sys-changeTenant' @click="openServer">
        <el-dropdown trigger="click" placement="bottom-start">
          <div class="dropMenu">
            <img src="@/assets/img/navbar/switchTenants01.svg" class="switchTenant1">
            <span :title="currentServerName" class="el-dropdown-changeTenant" v-if="currentServerName !== ''" >{{currentServerName}}</span>
          </div>
          <el-dropdown-menu v-if="servers.length >=1 || !!serverInput" slot="dropdown" class="tenant-menu">
            <el-input
              prefix-icon="el-icon-search"
              size="mini"
              v-model="serverInput"
              placeholder="搜索"
              class="changeServerInput"
              clearable
            >
            </el-input>
            <div class="tenant-item-list">
              <el-dropdown-item v-for="item in servers" :key="item.tenantCode" class="tenant-item">
                <div @click="saveSwitchServer(item)" class="sys-tenant1">
                  <el-tooltip class="item"  :content="item.tenantName" placement="top-start">
                    <span :class="item.tenantCode === userData.tenantCode ? 'currentServer': ''" class="tenant-name">{{item.tenantName}}</span>
                  </el-tooltip>
                </div>
              </el-dropdown-item>
            </div>
          </el-dropdown-menu>
          <el-dropdown-menu v-else style="display: none;"></el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
    <head-right />
    <!--修改密码-->
    <edit-pwd-drawer ref="EditPwdDrawerRef" />

    <!--设置密保-->
    <set-secret-drawer ref="setSecretDrawerRef" @firstSet="firstSet" />

    <!--选择租户-->
    <!--    <change-tenant-dialog ref="changeTenantDialogRef" />-->

    <!--查看版本-->
    <versions-dialog ref="versionsDialogRef" />

    <!--欢迎页配置-->
    <el-drawer
      :title="hussar_t({ key: 'setWelcome.title', fallbackStr: '欢迎页配置' })"
      :visible="welcomeDrawer"
      custom-class="welcome-drawer"
      :append-to-body="true"
      :direction="direction"
      :before-close="closeWelcomeDrawer"
      :wrapper-closable="false"
    >
      <welcome-conf v-if="welcomeDrawer" :is-business="true" @closeWelcomeDrawer="closeWelcomeDrawer" />
    </el-drawer>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { EditPwdDrawer, SetSecretDrawer, HeadRight } from 'hussar-layout';
import { hussarAxiosRequestUtils, caching, tenantUtils } from 'hussar-base';
import { welcomeConf, personalizedConfApi } from 'hussar-config';
import { userApi } from 'hussar-authorization';
import VersionsDialog from './components/VersionsDialog';
import { getLunar } from 'chinese-lunar-calendar';
import slogan from './components/slogan.vue';
import { LoginApi } from '../../../../../../api/loginApi';
import { orgPostApi } from '@/api/authority/forgetPwdApi';
import user from "@/pages/index/store/modules/user";
export default {
  name: 'HeadStyle',
  components: {
    VersionsDialog,
    EditPwdDrawer,
    SetSecretDrawer,
    welcomeConf,
    HeadRight,
    slogan
  },
  props: {
    isWelcome: {
      type: Boolean,
      default: false,
      required: false
    }
  },
  computed: {
    allowChange() {
      return caching.local.get('allowChange');
    },
    ...mapGetters([
      'sidebar',
      'avatar',
      'name',
      'tenantName',
      "tenantCode",
      'layoutLogo',
      'layoutSysname'
    ]),
    layoutConfigActive() {
      return this.$store.state.configIndex.layoutType;
    },
    isHome() {
      const flag = !!this.isWelcome;
      return flag;
    },
    internationalization() {
      return this.$store.getters.internationalization;
    },
    showTenant() {
      return !!this.tenantName;
    },
    lunarData() {
      return getLunar(new Date().getFullYear(), (new Date().getMonth() + 1), new Date().getDate());
    },
    date() {
      return this.$dayjs(new Date()).format('YYYY.MM.DD');
    },
    week() {
      return '日一二三四五六'.charAt(new Date().getDay());
    }
  },
  // eslint-disable-next-line vue/order-in-components
  data() {
    return {
      showHistory: false,
      isFullscreen: false,
      manual: true,
      loading: false,
      // 强制改密码或设置密保标记 1，改密 2，设置密保 3，都需要
      setFlag: 0,
      welcomeDrawer: false,
      direction: 'ttb',
      indexHref: '',
      isThreeRole: false,
      currentServerName: "",//当前租户
      servers: [],
      serverInput: '',
      resAllServers: [],
      userData: [],
      tenantEnable:false,
    };
  },
  mounted() {
    // eslint-disable-next-line no-undef
    $('.svg-con').attr('data-theme', caching.session.get('HussarIndexTheme'));
    window.document.documentElement.setAttribute('international-style', this.$store.getters.internationalization);
    this.getUserInfo();
  },
  watch: {
    'serverInput': {
      handler(newVal, oldVal) {
        if (newVal === '') {
          this.servers = this.resAllServers;
        } else {
          this.servers = this.resAllServers.filter((obj) => obj.tenantName.includes(newVal));
        }
      },
      deep: true,
    },
  },
  methods: {
    // 判断当前用户是否设置了密保
    isSecretQuestion() {
      this.hiddenScrollbar();
    },
    getUserInfo() {
      const userInfo = user.state.userInfo;
      this.userData = userInfo;
      if (user.state.tenantEnable) {
        this.tenantEnable = true;
        if (this.userData.tenantCode !== undefined && this.userData.tenantCode !== null && this.userData.tenantCode !== '') {
          this.isThreeRole = true;
          this.currentServerName = this.tenantName;
        }
      } else {
        this.tenantEnable = false;
      }
      // hussarAxiosRequestUtils.getAction(orgPostApi.getInformation, {}, { openEncrypt: true }).then(res => {
      //   if (res.code === 10000) {
      //     this.userData = res.data;
      //     if (user.state.tenantEnable) {
      //       this.tenantEnable = true;
      //       if (this.userData.tenantCode !== undefined && this.userData.tenantCode !== null && this.userData.tenantCode !== '') {
      //         this.isThreeRole = true;
      //         this.currentServerName = this.tenantName;
      //       }
      //     } else {
      //       this.tenantEnable = false;
      //     }

      //   }
      // });
    },
    firstSet() {
      if (this.setFlag === 1) {
        this.$refs.EditPwdDrawerRef.openDrawer(true);
      }
    },
    // 判断是否需要强制用户修改密码
    isForceChangePwd() {
      this.setFlag = 0;
      hussarAxiosRequestUtils.getAction(userApi.AuthorityUserApi.forceChangePwd).then(res => {
        if (res.code === 10000) {
          if (res.data.allowChange) {
            const allow = res.data.allowChange === 'YES';
            this.$store.dispatch('changeAllowPwd', allow);
          }
          if (res.data.changePwd == 'YES' && res.data.firstLogin === 'YES') {
            this.$refs.setSecretDrawerRef.openDrawer(true);
            this.setFlag = 1;
          } else if (res.data.changePwd == 'NO' && res.data.firstLogin === 'YES') {
            this.$refs.setSecretDrawerRef.openDrawer(true);
            this.setFlag = 0;
          } else if (res.data.changePwd == 'YES' && res.data.firstLogin === 'NO') {
            this.$refs.EditPwdDrawerRef.openDrawer(true);
            this.setFlag = 0;
          }
          this.hiddenScrollbar();
        }
      }).catch(() => {
        console.error(this.$t('navbar.requestFaild'));
      });
    },
    toggleSideBar() {
      this.$store.dispatch('ToggleSideBar');
    },
    toHussarV8() {
      window.open('/hussar_v8', '_blank');
    },
    // 打开切换租户弹框
    // openTenantDialog() {
    //   this.$refs.changeTenantDialogRef.openDialog();
    // },

    welcomeConfig(command) {
      if (command === 'custom') {
        this.welcomeDrawer = true;
      } else {
        this.$confirm(this.hussar_t({ key: 'navbar.defaultPage', fallbackStr: '确定恢复系统默认欢迎页吗？' }),
          this.hussar_t({ key: 'common.notice', fallbackStr: '提示' }), {
            confirmButtonText: this.hussar_t({ key: 'common.confirm', fallbackStr: '确定' }),
            cancelButtonText: this.hussar_t({ key: 'common.cancel', fallbackStr: '取消' }),
            cancelButtonClass: 'dialog-cancel',
            confirmButtonClass: 'dialog-save',
            closeOnClickModal: false,
            showClose: false,
            customClass: 'lcdp-message',
            type: 'warning'
          }).then(() => {
          hussarAxiosRequestUtils.postAction(personalizedConfApi.WithinPersonalizedConfApi.recoveryDefault).then(res => {
            if (res.code === 10000) {
              this.$store.dispatch('GenerateWelcomeConfig');
            } else {
              this.$message.error(res.msg);
            }
          });
        });
      }
    },
    // 关闭自定义欢迎页抽屉
    closeWelcomeDrawer() {
      this.welcomeDrawer = false;
      this.$store.dispatch('GenerateWelcomeConfig');
    },
    hiddenScrollbar() {
      this.$nextTick(() => {
        const el = document.querySelector('.edit-pwd-dialog .el-dialog');
        if (el) {
          el.style.overflow = 'hidden';
        }
      });
    },
        //打开切换列表
        openServer() {
      this.serverInput = '';
      hussarAxiosRequestUtils.getAction(LoginApi.getSwitchTenant).then(res => {
        if (res.code === 10000) {
          this.servers = res.data;
          this.resAllServers = res.data;
        } else {
          this.$message.error('请求数据失败');
        }
      }).catch(err => {
        console.log(err);
      })
    },
    //点击切换租户
    async saveSwitchServer(item) {
      if (item.tenantCode === this.tenantCode) {
        return
      }
      var param = {
        tenantCode: item.tenantCode,
      }
      tenantUtils.setTCode(item.tenantCode);
      try{
        hussarAxiosRequestUtils.getAction(LoginApi.toSwitchTenant,param).then((res) => {
          if (res.code === 10000) {
            document.location.reload();
          }
        })
      }catch(error){
        console.log(error);
      }
    },
  },
  created() {
    this.isSecretQuestion();
    this.isForceChangePwd();
    this.indexHref = window.location.origin + '/console/index.html#/index';
  }
};
</script>
<style>

</style>
<style lang="scss">

</style>
<style rel="stylesheet/scss" lang="scss" scoped>
@import '~@/styles/mixin.scss';

@import "@/styles/index/variables.scss";

.navbar {
  height: $base-nav-bar-height;
  background-color: #ffffff !important;
  border-bottom: 1px solid #e8e8e8;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
}

.navbar .head-style-right-box {
  padding-right: 32px;
  position: unset;
}

.sys-opt {
  display: flex;
  align-items: center;
  position: absolute;
  right: 184px;
  height: 100%;
  line-height: 100%;
}

.navbar-right{
    display: flex;
    float: right;
    align-items: center;
    height: 100%;
    margin-right: 10px;
    // margin-right:313px;
  }

</style>
<style lang="scss" scoped>
@import '~@/styles/mixin.scss';

.enterUser{
  cursor: pointer;
  /*border-radius: 13px;*/
  padding: 0 10px;
  height: 24px;
  display: inline-block;
  //position: absolute;
  color:#FFFFFF;
  text-align: center;
  line-height: 22px;
  font-size: 14px;
  //padding-left: 14px;
  background: var(--c-keyDownColor);
  border-radius: 13px;
  margin-right: 24px;
}
//.enterUser:hover{
//  border-radius: 13px;
//  color: #FFFFFF;
//  border: 1px solid var(--c-lightColor);
//  background: var(--c-themeColor);
//}
.item .setting-icon{
  font-size: 24px;
}
.top-date{
  font-size: 14px;
  font-weight: 400;
  color: #FFFFFF;
  line-height: 48px;
}
@media screen and (max-width: 1366px) {
  .top-slogan {
    display: none;
  }
}
</style>
<style scoped lang="scss">
  .sys-changeTenant{
    cursor: pointer;
  }
  .sys-changeTenant .el-dropdown{
    display: block;
    line-height: 14px;
  }
  .navbar-right{
    display: flex;
    float: right;
    align-items: center;
    height: 100%;
    margin-right: 10px;
    // margin-right:313px;
  }
  .dropMenu{
    display: flex;
    align-items: center;
    /*margin-top: 4px;*/
  }
  .el-dropdown-changeTenant{
    color: #ffffff;
    font-size: 14px;
    font-weight: 400;
    margin-top: 4px;
    height: 17px;
    /* width: 100px; */
    overflow: hidden;
    white-space: nowrap;
    max-width: 74px;
    margin-left: 3px;
    text-overflow: ellipsis;
  }
  .switchTenant1{
    width: 20px;
    /*position: absolute;*/
    /*top: 23px;*/
    /*right: 57px;*/
  }
  .tenant-menu{
    min-width: 200px;
    padding-bottom: 10px !important;
    top: 43px !important;
    height: auto;
  }
  .tenant-item-list{
    max-height: 400px!important;
    overflow: auto!important;
  }
  .tenant-item{
    padding: 0 8px;
  }
  .tenant-name{
    font-size: 12px;
    max-width: 150px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    display: block;
  }
  .currentServer{
    color: #2695F9;
  }
  .changeServerInput{
    width: calc(100% - 16px);
    margin: 0 8px;
  }
</style>
