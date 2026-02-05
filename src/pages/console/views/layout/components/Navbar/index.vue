<template>
  <div class="navbar" :class="{'is-tenant-mode':isTenantMode&&!!getTenantName,'open':isOpened,'close':!isOpened}">
    <!--  左侧 logo区域 -->
    <div class="logo-area flex flex-up-down">
      <!--  展示带字logo -->
      <div v-if="isShow.hamburger && isOpened" class="flex logo-big-con">
        <blob-img
          v-if="!!cslTextLogo"
          :src="'/attachment/showPicture?image='+ cslTextLogo" class="bpm-logo-big"
        />
        <img v-else src="@/assets/img/qqb-logo-big.png" class="bpm-logo-big">
      </div>
      <div v-else class="flex">
        <!--  展示小logo -->
        <blob-img
          v-if="!!cslLayoutLogo"
          :src="'/attachment/showPicture?image='+ cslLayoutLogo" class="bpm-logo"
          alt="" @click="toggleSideBarByLogo"
        />
        <img v-else src="@/assets/img/qqb-logo-sml.png" class="bpm-logo" @click="toggleSideBarByLogo">
      </div>
      <hamburger
        v-if="isShow.hamburger && isOpened"
        :toggle-click="toggleSideBar"
        :is-active="sidebar.opened"
        :visibility="isHome"
        class="hamburger-container flex flex-up-down"
      />
    </div>

    <!-- 中间一级菜单区域  -->
    <div class="nav-menu">
      <el-menu
        class="nav-menu-list"
        mode="horizontal"
      >
        <el-menu-item
          @click="clickTopMenu(item,index)"
          class="nav-menu-item"
          :class="currentClass(index)"
          v-for="(item, index) in menuArr"
          :key="index"
          style="cursor: pointer"
        >
          <svg-icon :icon-class="item.meta.icon" class="font_family nav-menu-item-icon" />
          <span class="nav-menu-item-title">{{ item.meta.title }}</span>
        </el-menu-item>
        <el-submenu
          v-if="moreMenu.length > 0" class="nav-menu-item" index="4" popper-class="menu-popup"
          :class="currentClass(5)"
        >
          <template slot="title">
            <svg-icon icon-class="more-menu" class="nav-menu-more-item-icon" />
            <span class="nav-menu-item-title">{{ hussar_t({ key: 'modelEdit.moreOperation', fallbackStr: '更多'}) }}</span>
          </template>
          <el-menu-item
            v-for="(item, index) in moreMenu" :key="index" style="cursor: pointer"
            @click="clickTopMenu(item,index + menuArr.length )" class="sebmenu-item"
            :class="menuClass(index+menuArr.length)"
          >
            {{ item.meta.title }}
          </el-menu-item>
        </el-submenu>
      </el-menu>
    </div>

    <!-- 右侧登录用户区域   -->
    <div class="right-region">
      <!-- 切换租户 -->
      <div class="navbar-right" v-if="tenantEnable">
        <div class="sys-changeTenant" @click="openServer">
          <el-dropdown trigger="click" placement="bottom-start">
            <div class="dropMenu">
              <img src="@/assets/img/navbar/switchTenants01.svg" class="switchTenant1">
              <span :title="currentServerName" class="el-dropdown-changeTenant" v-if="currentServerName !== ''">{{ currentServerName }}</span>
            </div>
            <el-dropdown-menu v-if="servers.length >=1 || !!serverInput" slot="dropdown" class="tenant-menu" :append-to-body="false">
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
                    <el-tooltip class="item" :content="item.tenantName" placement="top-start">
                      <span :class="item.tenantCode === userData.tenantCode ? 'currentServer': ''" class="tenant-name">{{ item.tenantName }}</span>
                    </el-tooltip>
                  </div>
                </el-dropdown-item>
              </div>
            </el-dropdown-menu>
            <el-dropdown-menu v-else class="tenant-menu-empty">
              <div class="empty-box">
                <span class="empty-text">{{ tenantLoading ? '加载中...' : '暂无数据' }}</span>
              </div>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </div>
      <a :href="indexHref" target="_blank" class="to-index-home" rel="noopenner noreferrer">
        <div class="enterUser"><i class="showHelp font_family icon-qqb-enter-the-portal" />{{ hussar_t({ key: 'navbar.portal', fallbackStr: '访问门户'}) }}</div>
      </a>

      <div class="head-change" v-show="isShowPostChange">
        <span class="vertical-line" />
        <span
          class="post-name"
          :title="showPostName"
        >{{ showPostName }}</span>
        <svg-icon icon-class="user-change" class="head-user-change" @click="userChange" />
      </div>

      <el-tooltip v-if="ifShowHelp" class="item" :content="hussar_t({ key: 'navbar.help', fallbackStr: '帮助中心'})" placement="bottom">
        <span @click="showHelp" class="el-help-position"><i
          class="showHelp font_family icon-qqb-help-center"
        /></span>
      </el-tooltip>

      <el-popover
        trigger="hover"
        width="240"
        placement="bottom-start"
        popper-class="user-info-popover"
        :visible-arrow="false"
        v-model="visible"
        ref="out_popover"
      >
        <div class="user-info-show" @mouseenter="handleMouseEnter('out')" @mouseleave="handleMouseLeave('out')">
          <div class="user-picture-info">
            <div class="photo-main-one">
              <div class="photo-main-span">
                {{ getNameFun(userName) }}
              </div>
            </div>
            <div class="user-show-info">
              <div class="user-info-tage">
                <span class="user-info-name">{{ userName }}</span>
                <el-tag
                  class="user-post-name"
                  v-if="userData.extendUserMap && userData.extendUserMap.postName"
                  :title="userData.extendUserMap.postName"
                >{{ userData.extendUserMap.postName }}</el-tag>
              </div>
              <div class="flex" v-if="userData.deptName !== '' || (userData.extendUserMap && userData.extendUserMap.postName)">
                <span class="user-organ-name" v-if="userData.deptName !== ''" :title="userData.deptName">{{ userData.deptName }}</span>
              </div>
              <!--              <div v-if="userData.tenantName">-->
              <!--                <span class="user-company-name" :title="userData.tenantName">{{ userData.tenantName }}</span>-->
              <!--                &lt;!&ndash;              <svg-icon icon-class="user-change" class="user-change" />&ndash;&gt;-->
              <!--              </div>-->
            </div>
          </div>
          <div class="user-info-set">
            <div @click="showStaffInfo" class="user-info">
              <svg-icon icon-class="user-info" class="item-img" />
              <span class="item-text">{{ hussar_t({ key: 'navbar.person', fallbackStr: '个人信息' }) }}</span>
            </div>
            <div @click="showChangePwd" class="user-info" v-if="allowChange">
              <svg-icon icon-class="change-pass" class="item-img" />
              <span class="item-text">{{ hussar_t({ key: 'navbar.changP', fallbackStr: '密码修改' }) }}</span>
            </div>
            <div @click="setSecretQuestion" class="user-info" v-if="allowChange">
              <svg-icon icon-class="setting-secret" class="item-img" />
              <span class="item-text">{{ hussar_t({ key: 'navbar.setS', fallbackStr: '设置密保' }) }}</span>
            </div>
            <div @click="userChange" v-show="isShowPostChange" class="user-info">
              <svg-icon icon-class="identity-switching" class="item-img change-user" />
              <span class="item-text">{{ hussar_t({ key: 'navbar.switchIdentity', fallbackStr: '切换身份' }) }}</span>
            </div>
            <el-popover
              ref="innerPopover"
              placement="left-start"
              width="280"
              trigger="hover"
              popper-class="user-info-popover inner-popover"
              :visible-arrow="false"
              v-model="numberVisible"
              v-if="currentShowAccount && showAccount"
            >
              <div @mouseenter="handleMouseEnter('inner')" @mouseleave="handleMouseLeave('inner')">
                <switch-account @closeUserPopover="closeUserPopover" />
              </div>
              <div slot="reference" class="user-info">
                <svg-icon icon-class="change-account" class="item-img" />
                <span class="item-text">{{ hussar_t({ key: 'navbar.changeUser', fallbackStr: '切换用户' }) }}</span>
                <svg-icon icon-class="to-right-arrow" class="item-right-img" />
              </div>
            </el-popover>
          </div>
          <div class="line" />
          <div @click="logout" class="login-out">
            <svg-icon icon-class="user-login-out" class="item-svg-img" />
            <span>{{ hussar_t({ key: 'navbar.exit', fallbackStr: '退出登录' }) }}</span>
          </div>
        </div>

        <div slot="reference" class="el-popover__reference">
          <img src="~@/assets/img/navbar/big.png" class="user-pic">
          <div class="head-style-name">
            <span class="user-name">{{ userName }}</span>
            <span
              v-if="userData.tenantName"
              class="tenant-name"
              :title="userData.tenantName"
            >
              {{ userData.tenantName }}
            </span>
          </div>
          <i class="font_family icon-bpm-lower-triangle triangle" />
        </div>
      </el-popover>
      <!-- <div v-if="isOpen" class="changeLan">
        <el-dropdown @command="handleCommand">
          <span class="el-dropdown-link">
            {{ selectedLang }}
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu
            slot="dropdown"
            class="login-dropdown-menu"
          >
            <el-dropdown-item
              v-for="language in langData"
              :key="language.langId"
              :command="language.langName"
              :disabled="language.disabled"
            >
              {{ language.langName }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div> -->
    </div>

    <!--个人信息修改-->
    <edit-info ref="editInfoRef" />

    <!--修改密码-->
    <edit-pwd ref="editPwdRef" />

    <!--设置密保-->
    <set-secret ref="setSecretRef" @firstSet="firstSet" />

    <!--   切换组织机构    -->
    <switch-org-post ref="switchOrgPostRef" />

  </div>
</template>
<script>
import { mapGetters } from 'vuex';
import { caching, hussarAxiosRequestUtils, TreeIconContent, BlobImg, tenantUtils } from 'hussar-base';
import { configBrand } from '@hussar/plugin-config-brand';
import { userApi } from 'hussar-authorization';
import { LoginApi } from '@/api/loginApi';
import { Hamburger, baseEmpty } from 'hussar-common';
import '@/styles/variables.scss';
import EditInfo from './components/EditInfo';
import EditPwd from './components/EditPwd';
import SetSecret from './components/SetSecret';
import { OPEN_MODE_EXTERNAL } from '@/utils/Constants';
import { getMenuIcon } from '@/utils/getMenuIcon';
import index from '@/pages/console/store/index';
import { orgPostApi } from '@/api/authority/forgetPwdApi';
import switchOrgPost from './components/switchOrgPost';
import user from '@/pages/console/store/modules/user';
import { hussar_t, initI18n, loadI18nMessagesAsync } from 'hussar-i18n';
import { loginUserInfo } from 'hussar-layout';
import switchAccount from './components/switchAccount';
import * as _ from 'lodash';
window.document.documentElement.setAttribute('data-theme', caching.session.get('HussarTheme'));

export default {
  components: {
    EditPwd,
    EditInfo,
    SetSecret,
    Hamburger,
    switchOrgPost,
    loginUserInfo,
    switchAccount,
    BlobImg,
    baseEmpty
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
      return this.$store.state.user.allowChange;
    },
    ...mapGetters([
      'sidebar',
      'avatar',
      'name',
      'tenantName',
      'permission_routers',
      'arrHead'
    ]),
    isOpened() {
      return this.$store.state.app.sidebar.opened;
    },
    isHome() {
      return !!this.isWelcome;
    },
    isShowPostChange() {
      if (_.get(this.userData, ['deptName']) || _.get(this.userData, ['extendUserMap', 'postName'])) {
        return true;
      } else {
        return false;
      }
    },
    showPostName() {
      if (!_.get(this.userData, ['extendUserMap', 'postName'])) {
        return _.get(this.userData, ['deptName']);
      } else {
        return (
          _.get(this.userData, ['deptName']) + (_.get(this.userData, ['extendUserMap', 'postName']) ? '-' : '') + _.get(this.userData, ['extendUserMap', 'postName'])
        );
      }
    },
    getTenantName() {
      return this.$store.state.user.tenantName;
      // return sessionStorage.getItem('HussarTenantName');
    },
    getName() {
      return this.$store.state.user.name;
    },
    cslLayoutLogo() {
      return this.$store.state.config.cslLayoutLogo;
    },
    cslTextLogo() {
      return this.$store.state.config.cslTextLogo;
    },
    ifShowHelp() {
      if (this.hussar_config_brand({ key: 'nologo' }) === true) {
        return false;
      } else {
        return true;
      }
    },
    // 门户地址
    indexHref: {
      get() {
        if (configBrand && configBrand.value?.portalUrl) {
          this.href = configBrand.value.portalUrl;
        } else {
          if (/\/static(?=\/).*\/console(?=\W)/.test(window.location.href)) {
            this.href =
              window.location.href.slice(
                0,
                window.location.href.indexOf('/console')
              ) + '/index.html#/';
          } else {
            this.href =
              window.location.href.slice(
                0,
                window.location.href.indexOf('/console')
              ) + '/';
          }
        }
        return this.href;
      },
      set(val) {
        this.href = val;
      }
    }
  },
  data() {
    return {
      parent: {},
      isFirstHome: true,
      currentNumber: -1, // 用来判断active样式类是否显示
      menuNumber: -1, // 用来判断activeMore样式类是否显示
      isShow: {
        changeTenant: false,
        tenantPwd: false,
        hamburger: true
      },
      loading: false,
      formLabelWidth: '132px',
      dataForTenantTree: '',
      defaultProps: {
        children: 'childrenList',
        label: 'text',
        isLeaf: function (data) {
          if (data.type === 'isRoot') {
            return false;
          } else {
            return !data.children;
          }
        }
      },
      selectDefaultExpanded: ['#'],
      // 弹出框保存是否加载
      dialogSubBtn: false,
      // 弹出框树是否显示
      treeShow: false,
      // 选中的节点
      checkedDataForTenant: undefined,
      tenantForm: {
        p_d: '',
        kaptcha: '',
        totp: ''
      },
      showTotp: false,
      showKaptcha: false,
      kaptchaUrl: '',
      // 切换租户时是否需要密码
      showTenantPwd: false,
      path: 'http://localhost:8888/hussarBpm/static/bpm/index.html',
      moreMenu: [],
      menuArr: [],
      userName: '',
      userData: {},
      visible: false,
      isTenantMode: !!window.tenantType,
      isThreeRole: false,
      currentServerName: '', // 当前租户
      servers: [],
      serverInput: '',
      resAllServers: [],
      tenantEnable: false,
      getArrHeadCount: 0, // 获取头部菜单次数
      isOpen: false, // 是否开启国际化
      selectedLang: '英语',
      langData: [],
      showAccount: true, // 全局是否显示账号切换
      currentShowAccount: false, // 第一次登录用户是否显示账号切换按钮
      numberVisible: false,
      OutPopoverVal: '',
      InnerPopover: '',
      tenantLoading: false,
      href: ''
    };
  },
  mounted() {
    this.getUserInfo();
    this.showAccount = this.$store.getters.isAccountSwitching;
    if (this.showAccount) {
      this.getIsShowAccountBUtton();
    }
    this.getArrHeadCount = 0;
    this.getArrHead();
    this.initInternational();
    // eslint-disable-next-line no-undef
    window.document.documentElement.setAttribute('international-style', this.$store.getters.internationalization);
  },
  watch: {
    arrHead: {
      handler(ol, nl) {
        this.getMenu(this.arrHead);
      }
    },
    serverInput: {
      handler(newVal, oldVal) {
        if (newVal === '') {
          this.servers = this.resAllServers;
        } else {
          this.servers = this.resAllServers.filter((obj) => obj.tenantName.includes(newVal));
        }
      },
      deep: true,
    },
    '$store.state.app.i18nData': {
      handler(nl, ol) {
        this.initInternational();
      }
    },
    // 监听numberVisible和visible解决鼠标移入内层popper时导致外层popper消失
    visible() {
      if (this.InnerPopover === '移入内层' && this.OutPopoverVal === '移出外层') {
        this.visible = true;
        this.$refs.out_popover.doShow();
      }
    },
    InnerPopover(val) {
      if (val === '移出内层' && this.OutPopoverVal === '移出外层') {
        this.visible = false;
        this.$refs.out_popover.doClose();
        this.InnerPopover = '';
        this.OutPopoverVal = '';
      } else if (val === '移入内层' && (this.OutPopoverVal === '' || val === '')) {
        this.numberVisible = false;
        this.$refs.innerPopover.doClose();
      }
    }
  },
  methods: {
    initInternational() {
      initI18n()
        .then(({ i18nData, activeLang }) => {
          this.isOpen = i18nData.enabled;
          this.langData = i18nData.sysMultiLangs;
          this.selectedLang = activeLang.langName;
          const newLan = this.langData.find((item) => item.langName === this.selectedLang);
          if (newLan) {
            newLan.disabled = true;
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    handleCommand(val) {
      const oldLan = this.langData.find((item) => item.langName === this.selectedLang);
      if (oldLan) {
        oldLan.disabled = false;
      }
      this.selectedLang = val || '';
      const newLan = this.langData.find((item) => item.langName === val);
      if (newLan) {
        newLan.disabled = true;
        loadI18nMessagesAsync(newLan.langCode);
      }
    },
    // 获取当前用户信息
    getUserInfo() {
      const userInfo = user.state.userInfo;
      if (user.state.tenantEnable) {
        const param = {
          username: caching.session.get('HussarUserAccount'),
        };
        hussarAxiosRequestUtils.getAction(LoginApi.getTenantMsg, param).then(res => {
          if (res.code === 10000) {
            // const headers = {
            //   Tcode: res.data.tenantCode,
            // };
            this.userName = userInfo.userName;
            this.userData = userInfo;
            if (user.state.tenantEnable) {
              this.tenantEnable = true;
              if (this.userData.tenantCode !== undefined && this.userData.tenantCode !== null && this.userData.tenantCode !== '') {
                this.currentServerName = this.userData.tenantName;
                this.isThreeRole = true;
              }
            } else {
              this.tenantEnable = false;
            }
          }
        });
      } else {
        this.userName = userInfo.userName;
        this.userData = userInfo;
        if (user.state.tenantEnable) {
          this.tenantEnable = true;
          if (this.userData.tenantCode !== undefined && this.userData.tenantCode !== null && this.userData.tenantCode !== '') {
            this.currentServerName = this.userData.tenantName;
            this.isThreeRole = true;
          }
        } else {
          this.tenantEnable = false;
        }
      }
    },

    userChange() {
      this.visible = false;
      this.$refs.switchOrgPostRef.openDialog();
    },

    getMenuIcon,
    // 获取菜单
    getMenu(allMenu) {
      if (document.getElementsByClassName('nav-menu').length) {
        const menuClientWidth = document.getElementsByClassName('nav-menu')[0].clientWidth;
        const menuWidth = allMenu.length * 130;
        if (menuWidth > menuClientWidth) {
          const moreNumber = Math.ceil((menuWidth - menuClientWidth) / 130) + 1;
          this.moreMenu = allMenu.slice(-moreNumber);
          this.menuArr = allMenu.slice(0, allMenu.length - moreNumber);
        } else {
          this.menuArr = allMenu;
        }
      }
    },
    clickTopMenu(item, index) {
      if (item.openMode === OPEN_MODE_EXTERNAL) {
        window.open(item.meta.externalLinks);
      } else {
        this.$nextTick(function () {
          document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
        });
        this.$store.commit('setItemObj', { itemObj: item });
        if (index >= this.menuArr.length) {
          this.currentNumber = this.menuArr.length;
        } else {
          this.currentNumber = index;
        }
        this.menuNumber = index;
        const arr = [];
        arr.push(item);
        this.$emit('changeIndex', arr);
        document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
        if (caching.session.get('consoleSidebarStatus') === 1) {
          this.isShow.hamburger = false;
        } else {
          this.isShow.hamburger = true;
        }
        this.isFirstHome = false;
      }
    },
    currentClass(index) {
      if (this.currentNumber === index) {
        return 'active';
      } else if (this.moreMenu.length !== 0 && this.currentNumber === index) {
        return 'active';
      } else {
        return '';
      }
    },
    menuClass(index) {
      return [this.menuNumber === index ? 'activeMore' : ''];
    },
    showStaffInfo() {
      this.visible = false;
      this.$refs.editInfoRef.openDrawer();
    },
    // 打开设置密保对话框
    setSecretQuestion() {
      this.visible = false;
      this.$refs.setSecretRef.openDrawer(false);
    },
    // 判断是否需要强制用户修改密码
    isForceChangePwd() {
      hussarAxiosRequestUtils.getAction(userApi.AuthorityUserApi.forceChangePwd).then(res => {
        if (res.code === 10000) {
          if (res.data.allowChange) {
            const allow = res.data.allowChange === 'YES';
            this.$store.dispatch('changeAllowPwd', allow);
          }
          if (res.data.changePwd === 'YES' && res.data.firstLogin === 'YES') {
            this.$refs.setSecretRef.openDrawer(true);
          } else if (res.data.changePwd === 'NO' && res.data.firstLogin === 'YES') {
            this.$refs.setSecretRef.openDrawer(true);
          } else if (res.data.changePwd === 'YES' && res.data.firstLogin === 'NO') {
            this.$refs.editPwdRef.openDrawer(true);
          }
        }
      });
    },
    showChangePwd() {
      this.visible = false;
      this.$refs.editPwdRef.openDrawer(false);
    },
    firstSet() {
      this.$refs.editPwdRef.openDrawer(true);
    },
    toggleSideBar() {
      this.$nextTick(function () {
        document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
      });
      this.$store.dispatch('ToggleSideBar').then(() => {
        // 重新渲染需要时间
        setTimeout(() => {
          this.getMenu(this.arrHead);
        }, 100);
      });
      if (caching.session.get('consoleSidebarStatus') === 1) {
        this.isShow.hamburger = false;
        this.$nextTick(function () {
          document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
        });
      } else {
        this.isShow.hamburger = true;
        this.$nextTick(function () {
          document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
        });
      }
    },
    toggleSideBarByLogo() {
      if ((!this.isShow.hamburger && document.getElementsByClassName('app-home').length === 0) || (!this.isOpened && !this.isFirstHome)) {
        this.$store.dispatch('ToggleSideBar').then(() => {
          // 重新渲染需要时间
          setTimeout(() => {
            this.getMenu(this.arrHead);
          }, 100);
        });
        this.$nextTick(function () {
          document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
        });
        if (caching.session.get('consoleSidebarStatus') === 1) {
          this.isShow.hamburger = false;
          this.$nextTick(function () {
            document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
          });
        } else {
          this.isShow.hamburger = true;
          this.$nextTick(function () {
            document.getElementsByClassName('app-wrapper')[0].classList.remove('app-home');
          });
        }
      }
    },
    logout() {
      this.$confirm(hussar_t({ key: 'navbar.confirmExit', fallbackStr: '确定要退出吗？' }), hussar_t({ key: 'common.notice', fallbackStr: '提示' }), {
        confirmButtonText: hussar_t({ key: 'common.confirm', fallbackStr: '确定' }),
        cancelButtonText: hussar_t({ key: 'common.cancel', fallbackStr: '取消' }),
        cancelButtonClass: 'dialog-cancel',
        confirmButtonClass: 'dialog-save',
        showClose: false,
        closeOnClickModal: false,
        type: 'warning',
        customClass: 'lcdp-message'
      }).then(() => {
        const loading = this.$loading({
          lock: true,
          text: hussar_t({ key: 'perform_operation_later', fallbackStr: '正在退出中，请稍后操作。' }),
          background: 'rgba(0, 0, 0, 0.4)',
          customClass: 'loadingClass'
        });
        const loginType = caching.local.get('loginType');
        // 发送异步请求，后台校验登录状态，单点登录时返回服务端退出登录地址
        hussarAxiosRequestUtils.postAction(LoginApi.validateLogout).then(res => {
          this.$store.dispatch('LogOut').then((url) => {
            // 返回logoutUrl时，重定向到后台登出方法
            if (loginType === 'ssoLogin') {
              // 重定向到后台退出登录方法
              window.location.href = window.baseUrl + LoginApi.unifyLogout;
            } else {
              location.assign(url);
              if (url) {
                index.dispatch('ResetState');
                this.$store.dispatch('tagsView/clearTagState');
              }
            }
          }).catch(() => {
            location.assign('');
          });
        }).catch(() => {
          location.assign('');
        }).finally(() => {
          loading.close();
        });
      }).catch((res) => {
        console.log(res);
      });
    },
    showTotpKapcha() {
      hussarAxiosRequestUtils.getAction(LoginApi.getTotpKapcha).then(res => {
        if (res.code === 10000) {
          this.showTotp = res.data.totp;
          this.showKaptcha = res.data.kaptcha;
        }
      });
    },
    // 弹出框加载loading
    openDialogLoading() {
      this.treeShow = false;
      this.$nextTick(() => {
        this.dialogLoading = this.$loading({
          target: document.querySelector('.el-dialog')
        });
      });
    },
    // 弹出框关闭loading
    closeDialogLoading() {
      this.treeShow = true;
      this.$nextTick(() => {
        this.dialogLoading.close();
      });
    },
    //  进入工作流
    openBPM() {
      window.open('http://localhost:8888/hussarBpm/static/bpm/index.html');
    },
    showHelp() {
      window.open('http://help.nocode.jxdinfo.com/help/');
    },
    /* 树加载图标*/
    renderContent(h, { root, node, data }) {
      const iconType = TreeIconContent.treeContent(data);
      return (
        <div class='custom-tree-node'>
          <div class='tree-node-info'>
            <span title={node.label}>{node.label}</span>
          </div>
        </div>
      );
    },
    findUrl(data, path) {
      // const headData = caching.session.get('arrHead');
      const headData = this.$store.state.permission.arrHead;
      for (const headItem of headData) {
        if (headItem.children && data[0].path === headItem.children[0].path) {
          this.parent = data;
          break;
        }
      }
      for (const item of data) {
        if (item.children) {
          this.findUrl(item.children, path);
        } else if (item.path === path) {
          const currentMenu = [{ children: this.parent }];
          this.$emit('changeIndex', currentMenu);
          for (let i = 0; i < this.arrHead.length; i++) {
            if (this.arrHead[i].children && this.arrHead[i].children[0].path === this.parent[0].path) {
              this.currentNumber = i;
              break;
            }
          }
          break;
        }
      }
    },
    isSideBarClosed() {
      // 侧边栏是否关闭
      return caching.session.get('consoleSidebarStatus') === 1;
    },
    resizeMenuArea() {
      this.$nextTick(() => {
        this.moreMenu = [];
        this.getMenu(this.arrHead);
      });
    },
    getArrHead() {
      if (this.$store.state.permission.arrHead.length !== 0) {
        this.findUrl(this.$store.state.permission.arrHead, this.$route.path);
      } else {
        this.getArrHeadCount++;
        if (this.getArrHeadCount < 100) {
          setTimeout(() => {
            this.getArrHead();
          }, 100);
        }
      }
    },
    // 打开切换列表
    openServer() {
      this.serverInput = '';
      this.tenantLoading = true;
      hussarAxiosRequestUtils.getAction(LoginApi.getSwitchTenant).then(res => {
        if (res.code === 10000) {
          this.servers = res.data;
          this.resAllServers = res.data;
        } else {
          this.$message.error('请求数据失败');
        }
        this.tenantLoading = false;
      }).catch(err => {
        console.log(err);
        this.tenantLoading = false;
      });
    },
    // 点击切换租户
    async saveSwitchServer(item) {
      if (item.tenantCode === this.userData.tenantCode) {
        return;
      }
      const param = {
        tenantCode: item.tenantCode,
      };
      tenantUtils.setTCode(item.tenantCode);
      try {
        hussarAxiosRequestUtils.getAction(LoginApi.toSwitchTenant, param).then((res) => {
          if (res.code === 10000) {
            document.location.reload();
          }
        });
      } catch (error) {
        console.log(error);
      }
    },
    // 判断是否显示账号切换按钮
    getIsShowAccountBUtton() {
      const params = {
        originalUserId: caching.local.get(window.appFirstUserId)
      };
      hussarAxiosRequestUtils.getAction(orgPostApi.switchUserFlag, params).then(res => {
        if (res.code === 10000) {
          this.currentShowAccount = res.data;
        }
      });
    },
    // 切换账号
    accountSwitching() {
      this.visible = false;
      this.$refs.accountSwitching.openDialog();
    },
    // 姓名后两位，并过滤数字
    getNameFun(userName) {
      if (userName.length > 2) {
        userName = userName.replace(/[0-9]/g, '');
        userName = userName.slice(-2);
        return userName;
      } else {
        return userName;
      }
    },
    closeUserPopover() {
      this.visible = false;
      this.numberVisible = false;
    },
    // handleMouseEnter，handleMouseLeave解决鼠标移入内层popper时导致外层popper消失
    handleMouseEnter(val) {
      if (val === 'out') {
        this.OutPopoverVal = '移入外层';
      } else {
        this.InnerPopover = '移入内层';
      }
    },
    handleMouseLeave(val) {
      if (val === 'out') {
        this.OutPopoverVal = '移出外层';
      } else {
        this.InnerPopover = '移出内层';
      }
    }
  },
  created() {
    // 判断是否需要强制修改密码
    this.isForceChangePwd();
    this.showTotpKapcha();
    // /\/static(?=\/).*\/console(?=\W)/
    const regex = new RegExp(
      '/static(?=\\/)' +
        '.*' +
        '/console' +
        '(?=\\W)'
    );
    if (regex.test(window.location.href)) {
      this.indexHref = window.location.href.slice(0, window.location.href.indexOf('/console')) + '/index.html#/';
    } else {
      this.indexHref = window.location.href.slice(0, window.location.href.indexOf('/console')) + '/';
    }

    if (this.isSideBarClosed() && this.$route.path !== '/index') {
      this.isShow.hamburger = false;
    }
    if (this.$route.path !== '/index') {
      this.isFirstHome = false;
    }
    this.$nextTick(() => {
      this.getMenu(this.arrHead);
    });
    window.addEventListener('resize', this.resizeMenuArea);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeMenuArea);
  }
};
</script>
<style>
.dialogFitHeight {
  overflow: auto
}
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
$console-menu-width: 220px;
$console-menu-close-width: 65px;
$header-height: 56px;
$navbar-right: 140px;
// 有岗位部门切换的右上角信息宽度
$header-right-has-organ: 422px;
$header-right: 300px;
$header-center: calc(100% - #{$console-menu-width} - #{$header-right});
// 有岗位部门切换的中间菜单宽度
$header-center-has-organ: calc(100% - #{$console-menu-width} - #{$header-right-has-organ});
$header-center-close-width: calc(100% - #{$console-menu-close-width} - #{$header-right});

$header-right-tenant-mode: 390px;
$header-center-tenant-mode: calc(100% - #{$console-menu-width} - #{$header-right-tenant-mode});
$header-center-close-width-tenant-mode: calc(100% - #{$console-menu-close-width} - #{$header-right-tenant-mode});
.navbar {
  background: #2695f9 url("~@/assets/img/navbar/background@2x.png") no-repeat left;
  display: flex;
  flex-wrap: nowrap;
  height: $header-height;
  line-height: $header-height;

  /*左侧logo区域*/
  .logo-area {
    width: $console-menu-width;
    height: 100%;
    line-height: $header-height;
    // padding-left: 24px;
    font-weight: bold;
    font-size: 24px;
    color: #fff;
    box-shadow: 1px 0px 5px 0px #01010126;
    transition: all 0.2s;
    overflow: hidden;
    justify-content: space-between;
    .bpm-logo {
      width: 38px;
      height: 38px;
    }

    .bpm-logo-big {
      max-width: 135px;
      height: 38px;
    }

    .logo-big-con {
      width: calc(100% - 36px);
      display: flex;
      justify-content: center;
    }

    .hamburger-container {
      height: $header-height;
      padding: 0 12px 0 0;
    }
  }

  /*中间菜单区域*/
  .nav-menu {
    width: $header-center;
    //width: $header-center-has-organ;
    height: 100%;

    .active {
      background-color: #1480e3;
    }

    .nav-menu-list {
      height: 100%;
      background-color: transparent;
      border: none;

      .nav-menu-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: white;
        width: 120px;
        height: 100%;
        border: none;

        &:hover {
          background-color: rgba(20, 128, 227, 0.6);
        }

        &:focus {
          background-color: rgba(20, 128, 227, 0.6);
        }

        .nav-menu-item-icon {
          color: white;
          font-size: 30px;
          width: 22px;
          height: 22px;
        }

        .nav-menu-more-item-icon {
          width: 32px;
          height: 32px;
        }

        .nav-menu-item-title {
          font-size: 12px;
          color: #ffffff;
          line-height: 20px;
          font-weight: 400;
          padding-top: 2px;
        }

        .nav-menu-list {
          height: 100%;
        }
      }
    }
  }

  .nav-menu.has-organ {
    //width: $header-center-has-organ;
    width: $header-center;
  }

  // 切换租户区域
  .navbar-right{
    width: $navbar-right;
    padding-right: 10px;
    display: flex;
    float: right;
    align-items: center;
    height: 100%;
  }
  /*右侧区域*/
  .right-region {
    width: $header-right;
    height: $header-height;
    line-height: $header-height;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 16px;
    transition: all 0.2s;

    /*访问门户*/
    .to-index-home {
      width: auto;
      position: relative;
      .enterUser {
        cursor: pointer;
        width: auto;
        height: 24px;
        white-space: nowrap;
        padding: 0 12px;
        display: inline-block;
        color: #fff;
        text-align: center;
        line-height: 24px;
        font-size: 14px;
        background: #0C76D6;
        border-radius: 13px;
        margin-right: 14px;

        &:hover {
          border-radius: 13px;
          background: #006ED4;
        }
      }
    }

    /*帮助中心*/
    .el-help-positions {
      margin-right: 16px;
    }

    .el-help-position {
      margin-right: 16px;
    }

    .vertical-line {
      display: inline-block;
      width: 1px;
      height: 16px;
      opacity: 0.5;
      background: #FFFFFF;
    }

    .head-change {
      display: flex;
      align-items: center;
      margin-right: 18px;

      .post-name {
        display: inline-block;
        max-width: 104px;
        color: #FFFFFF;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 8px;
      }

      .head-user-change {
        fill: currentColor;
        color: #FFFFFF;
        width: 16px;
        height: 16px;
        &:hover{
          cursor: pointer;
        }
      }
    }

    /*用户按钮*/
    .sys-button {
      display: flex;
      justify-content: center;
      align-items: center;

      .superUser-name {
        display: flex;
        align-items: center;
        position: relative;
        height: 30px;
      }

      .sys-avatar {
        margin-right: 0px;
        padding-left: 0px;
        height: 30px;
        margin-top: 0;
        cursor: pointer;
      }

    }
    /*中英文切换*/
      .changeLan {
        display: inline-block;
        padding: auto 20px;
        .el-dropdown{
          width: 80px;
          line-height: 28px;
        }
        .el-dropdown-link {
          color: #FFF;
          cursor: pointer;
        }
        .login-dropdown-menu {
          max-height: 280px;
          overflow: hidden;
        }
        .login-dropdown-menu:hover {
          overflow: auto;
        }
        .login-dropdown-menu::-webkit-scrollbar {
          width: 14px;
        }
      }
  }

  // 有切换身份
  .right-region.has-head-change {
    //width: $header-right-has-organ;
    width: $header-right;
  }
}

// 中间菜单-更多（左侧菜单折叠时）
#app .navbar .nav-menu .nav-menu-list .nav-menu-item .nav-menu-more-item-icon {
  margin-left: 0;
}

// 右上角用户信息样式
.user-info-show {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;

  .user-picture-info {
    width: 100%;
    height: 72px;
    background-image: url("~@/assets/img/navbar/user-background.png");
    border-radius: 4px 4px 0 0;
    display: flex;
    align-items: center;
    padding: 0 16px 0 17px;
    box-sizing: border-box;
    .photo-main-one {
      width: 48px;
      height: 48px;
      background: var(--c-themeColor);
      border-radius: 100%;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      .photo-main-span {
        font-size: 14px;
        font-weight: 400;
      }
    }
  }

  .user-show-info {
    display: flex;
    flex-direction: column;
    text-align: center;
    padding: 2px 0 4px 0;
    box-sizing: border-box;
    width: calc(100% - 48px - 12px);
    .user-info-tage{
      display: flex;
      align-items: center;
      margin-bottom: 5px;
      .user-info-name {
        font-weight: 400;
        font-size: 16px;
        color: #262626;
        margin-right: 8px;
        line-height: 21px;
      }
      .user-post-name {
        width: 56px;
        height: 17px;
        border-radius: 4px;
        line-height: 15px;
        background: #dfeffe;
        font-weight: 400;
        font-size: 12px;
        line-height: 17px;
        color: #2794f8;
        text-align: center;
        padding: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        border: none;
      }
    }

    .flex{
      display: flex;
      align-items: center;
      text-align:left;
      .user-organ-name {
        line-height: 16px;
        font-weight: 400;
        font-size: 12px;
        color: #595959;
        width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

       /*  .user-post-name {
        width: 54px;
        height: 17px;
        line-height: 15px;
        background: #E6F7FF;
        border-radius: 4px;
        font-weight: 400;
        font-size: 12px;
        color: #0D8EFF;
        text-align: center;
        padding: 0;
        margin-right: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
       }*/

      .user-company-name {
        font-weight: 400;
        font-size: 14px;
        color: #595959;
        margin-right: 4px;
      }
    }

    .user-change {
      fill: currentColor;
      color: #C2C7CC;
      &:hover{
        color: var(--c-themeColor);
        cursor: pointer;
      }
    }
  }
}

.user-info-set {
  padding: 4px 0;
  box-sizing: border-box;
  width: 100%;

  .user-info {
    padding:0 18px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;
    height: 32px;

    &:hover {
      .svg-icon {
        fill: currentColor;
      }
      background: #f0f0f0;
      cursor: pointer;
    }
    ::v-deep .item-img {
      color: #666666 !important;
      width: 16px;
      height: 16px;
      margin-right: 8px;
    }
    .item-right-img{
      color: #999999 !important;
      width: 16px;
      height: 16px;
    }

    .item-text {
      color: #1f1f1f;
      font-size: 14px;
      font-weight: 400;
      line-height: 32px;
      display: inline-block;
      width: calc(100% - 40px);
    }
  }
}

.el-popover__reference {
  display: flex;
  // height: 60px;
  align-items: center;
  &:hover {
    cursor: pointer;
  }
  .user-pic {
    width: 30px;
    height: 30px;
    cursor: pointer;
  }

  .head-style-name {
    max-width: 104px;
    font-weight: 400;
    color: #ffffff;
    display: flex;
    flex-wrap: wrap;
    line-height: 20px;
    margin: 25px 8px;
    flex-direction: column;
    .user-name {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tenant-name {
      max-width: 104px;
      opacity: 0.8;
      font-size: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
.line {
  width: 100%;
  border-top:1px solid #d9d9d9;
}
.login-out {
  padding:0 18px;
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  margin: 4px 0;
  line-height: 32px;
  display: flex;
  align-items: center;
  color: #1f1f1f;
  &:hover {
    background: #f0f0f0;
    cursor: pointer;
  }
  .item-svg-img{
    width: 16px;
    height: 16px;
    margin-right: 8px;
  }
}

/*左侧菜单折叠时*/
.navbar.close{
  .logo-area{
    width: $console-menu-close-width;
    padding-left: 12px !important;
    padding-right: 5px;
    cursor: pointer;
  }

  .nav-menu{
    width:$header-center-close-width;
  }
}

//<!--多租戶模式-->
.navbar.is-tenant-mode{
  /*中间菜单区域*/
  .nav-menu {
    width: $header-center-tenant-mode;
  }
  /*右侧区域*/
  .right-region {
    width: $header-right-tenant-mode;
  }

  &.close{
    .nav-menu{
      width: $header-center-close-width-tenant-mode;
    }
  }
}
.avatar {
  width: 30px;
  height: 30px;
  margin-right: 8px;
}

.focusing {
  outline-width: 0;
}

.language {
  font-size: 16px;
  padding: 0 10px;
  border-color: #ffffff !important;
  float: left;
  line-height: 24px;
  height: 22px;
  cursor: pointer;
}

.logo-area img {
  margin-right: 8px;
  vertical-align: middle;
}

/*导航栏按钮样式*/
.header-title-p {
  font-size: 16px;
  height: 22px;
  line-height: 22px;
}

.header-title-c {
  color: #B3B3B3;
  font-size: 8px;
  height: 11px;
  line-height: 11px;
  opacity: 1;
}

.header-title-item {
  color: #4E4F4F;
  height: 50px;
  float: left;
  margin-left: 88px;
  margin-top: 18px;
  margin-bottom: 18px;
  background: url("~@/assets/img/to_xmsz.png") no-repeat;
  background-size: 100%;
}

.header-title-item:hover {
  color: #FFFFFF;
  cursor: pointer;
  background: url("~@/assets/img/to_xmsz_yy.png") no-repeat;
  background-size: 100%;
  -webkit-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  -moz-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  border-radius: 5px;
}

.header-title {
  width: 220px;
  padding: 9px 0 8px 58px;
}

.header-title-item-center {
  color: #4E4F4F;
  height: 50px;
  float: left;
  margin-top: 18px;
  margin-bottom: 18px;
  margin-left: 37px;
  background: url("~@/assets/img/to_tf.png") no-repeat;
  background-size: 100%;
}

.header-title-item-center:hover {
  color: #FFFFFF;
  cursor: pointer;
  background: url("~@/assets/img/to_tf_yy.png") no-repeat;
  background-size: 100%;
  -webkit-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  -moz-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  border-radius: 5px;
}

.header-title-item-right {
  color: #4E4F4F;
  height: 50px;
  float: left;
  margin-top: 18px;
  margin-bottom: 18px;
  margin-left: 37px;
  background: url("~@/assets/img/to_gzl.png") no-repeat;
  background-size: 100%;
}

.header-title-item-right:hover {
  color: #FFFFFF;
  cursor: pointer;
  background: url("~@/assets/img/to_gzl_yy.png") no-repeat;
  background-size: 100%;
  -webkit-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  -moz-box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  box-shadow: 0px 0px 4px 4px rgb(0, 61, 154, 0.6);
  border-radius: 5px;
}

.header-title-bg {
  background-size: cover;
  -webkit-background-size: cover;
  -o-background-size: cover;
  background-position: center 0;
  image-rendering: -moz-crisp-edges; /* Firefox */
  image-rendering: -o-crisp-edges; /* Opera */
  image-rendering: -webkit-optimize-contrast; /* Webkit (non-standard naming) */
  image-rendering: crisp-edges;
  -ms-interpolation-mode: nearest-neighbor;
}

.header-title-bg:hover {
  background-size: cover;
  -webkit-background-size: cover;
  -o-background-size: cover;
  background-position: center 0;
  image-rendering: -moz-crisp-edges; /* Firefox */
  image-rendering: -o-crisp-edges; /* Opera */
  image-rendering: -webkit-optimize-contrast; /* Webkit (non-standard naming) */
  image-rendering: crisp-edges;
  -ms-interpolation-mode: nearest-neighbor;
}

.sys-float {
  .sys-right {
    float: right;
    /*top: 15px;*/
    /*right: 70px;*/
    height: 38px;
    right: 176px;
    position: absolute;
  }

  .sys-func {
    float: right;
    top: 15px;
    right: 172px;
    height: 38px;
  }
}

.img {
  position: absolute;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  height: 16px;
  border-style: none;
  margin-left: -5px;
  margin-top: 10px;
}

.el-dropdown-menu__item:not(.is-disabled):hover, .el-dropdown-menu__item:focus {
  background: #ffffff;
  color: #2695F9;
}

.el-dropdown-menu {
  padding-bottom: 0;
}

.showHelp {
  cursor: pointer;
  color: #fff;
}

.triangle {
  color: #fff;
  line-height: 30px;
}

.sys-button .sys-avatar .name3 {
  max-width: 74px;
  opacity: 1;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
  color: #ffffff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
}
</style>

<style lang="scss" scoped>

.tenant {
  //height: 20px;
  line-height: initial;
  display: -webkit-box;
  margin-right: 16px;

  .tenant-label {
    height: 20px;
    opacity: 1;
    font-size: 14px;
    text-align: center;
    color: #ffffff;
    white-space: nowrap;
  }

  .tenant-name {
    height: 20px;
    opacity: 1;
    font-size: 14px;
    text-align: center;
    color: #ffffff;
    max-width: 56px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
<!--// 菜单样式-->
<style lang="scss" scoped>
// 更多 样式
::v-deep .el-submenu {

  .el-submenu__title {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &:hover {
      background-color: rgba(20, 128, 227, 0.6);
    }

    .el-submenu__icon-arrow {
      display: none;
    }
  }
}

//更多下拉框的样式
.el-menu--horizontal .el-menu .el-menu-item.is-active, .el-menu--horizontal .el-menu .el-submenu.is-active > .el-submenu__title {
  color: #545672;
  padding: 0 16px;
  height: 40px;
}

.el-menu--horizontal .el-menu .el-menu-item.is-active.activeMore {
  color: #2794F8;
  background-color: #E9F4FE;
}

.el-menu--horizontal .sebmenu-item:not(.is-disabled):hover, .el-menu--horizontal .sebmenu-item:not(.is-disabled):focus {
  color: #2794F8;
  background-color: #E9F4FE;
}
</style>
<style lang="scss">
.name-el-dropdown {
  box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.20);
  padding-top: 2px;
  border-radius: 2px;

  .popper__arrow {
    left: 80px !important;
  }

  .el-dropdown-menu__item {
    width: 126px;
    line-height: 40px;
    color: #545672;
    font-size: 14px;
  }

  .el-dropdown-menu__item i {
    margin-right: 6px;
    font-size: 16px;
  }

  .el-dropdown-menu__item:not(.is-disabled):hover {
    background-color: #E9F4FE;
  }
}

</style>
<style>
.menu-popup .el-menu--popup {
  width: 120px;
  min-width: 120px;
  padding: 0;
}

.user-info-popover {
 background: #FFFFFF;
 box-shadow: 0 0 8px 0 #00000033;
 border-radius: 2px;
 padding: 0;
}
.inner-popover{
  margin-right: 5px !important;
  margin-top: 0px !important;
}
</style>
<style lang="scss" scoped>

  .sys-changeTenant{
    margin-right: 24px;
    cursor: pointer;
  }
  .sys-changeTenant .el-dropdown{
    display: block;
    line-height: 14px;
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
    /* width: 100px; */
    margin-top: 4px;
    height: 17px;
    overflow: hidden;
    white-space: nowrap;
    max-width: 100px;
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
    top: 30px !important;
    height: auto;
  }
  .tenant-menu-empty .empty-box {
    width: 216px;
    text-align: center;
    ::v-deep .empty-text {
      display: inline-block;
      height: 70px;
      line-height: 60px;
      color: #909399;
    }
  }
  .tenant-item-list{
    max-height: 400px!important;
    overflow: auto!important;
  }
  .tenant-item{
    padding: 0 8px;
  }
  .tenant-name{
    height: 20px;
    font-size: 12px;
    max-width: 150px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    display: block;
    line-height: 20px!important;
  }
  .sys-tenant1{
    display: flex;
    height: 36px;
    align-items: center;
  }
  .currentServer{
    color: #2695F9;
  }
  .changeServerInput{
    width: calc(100% - 16px);
    margin: 0 8px;
  }
</style>
