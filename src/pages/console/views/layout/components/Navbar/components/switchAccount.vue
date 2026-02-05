<template>
  <div class="user-number">
    <div class="item-user-number" :style="{'paddingRight':list.length>11 ? '0' : '16px'}" v-for="(item,index) in list" :key="index" @click="checkPost(item,index,1)">
      <div class="item-photo-main">
        <span>{{ getNameFun(item.userName) }}</span>
      </div>
      <div class="item-user-content">
        <div class="item-user-name">{{ item.userName }}</div>
        <div class="item-tenant-name">
          <span :title="item.organName">{{ item.organName }}</span>
        </div>
      </div>
      <svg-icon icon-class="check-number" class="item-select-img" v-if="index === currentIndex" />
    </div>
  </div>
</template>
<script>
import { hussarAxiosRequestUtils, caching } from 'hussar-base';
import { orgPostApi } from '@/api/authority/forgetPwdApi';

export default {
  name: 'SwitchOrgPost',
  // 切换组织岗位
  data() {
    return {
      list: [],
      currentIndex: -1,
      defaultUserInfo: {
        userId: '',
      },
      currentData: undefined,
    };
  },
  computed: {
    // 首次登录的id
    HussarFirstUserId() {
      return caching.local.get(window.appFirstUserId);
    },
    // 当前登陆人的id
    HussarUserId() {
      return caching.local.get(window.appUserId);
    }
  },
  mounted() {
    this.initList();
  },
  methods: {
    // 获取用户组织岗位列表
    initList() {
      const params = {
        originalUserId: this.HussarFirstUserId
      };
      hussarAxiosRequestUtils.getAction(orgPostApi.getUserAccountList, params).then(res => {
        if (res.code === 10000) {
          this.list = res.data;
          this.defaultUser(res.data, this.HussarUserId);
        }
      });
    },
    // 默认勾选当前身份
    defaultUser(listData, userId) {
      // 赋值当前登录用户身份信息
      this.defaultUserInfo.userId = userId || null;
      listData.forEach((item, index) => {
        if (item.userId === userId) {
          this.checkPost(item, index, 0);
        }
      });
    },
    // 选择身份
    checkPost(val, index, number) {
      if (number === 0) {
        this.currentIndex = index;
        this.currentData = val;
      } else {
        if (this.HussarUserId === val.userId) {
          // 一致，什么都不做
        } else {
          this.saveDrawer(val);
        }
      }
    },
    // 切换账号
    saveDrawer(val) {
      const params = {
        originalUserId: this.HussarFirstUserId, // 原始用户id
        userId: val.userId, // 切换目标用户ID
        postId: val.postId, // 切换目标用户ID
        struId: val.struId, // 切换目标用户ID
      };
      this.$emit('closeUserPopover');
      hussarAxiosRequestUtils.postAction(orgPostApi.switchUserAccount, params).then(res => {
        if (res.code === 10000) {
          // 刷新浏览器
          window.location.reload();
        }
      });
    },
    getNameFun(userName) {
      if (userName.length > 2) {
        userName = userName.replace(/[0-9]/g, '');
        userName = userName.slice(-2);
        return userName;
      } else {
        return userName;
      }
    },
  }
};
</script>

<style lang="scss" scoped>
.user-number{
  padding: 4px 0;
  box-sizing: border-box;
  overflow: hidden auto;
  max-height: 488px;
  width: 280px;
  .item-user-number{
    padding: 0 16px;
    box-sizing: border-box;
    height: 48px;
    cursor: pointer;
    display: flex;
    align-items: center;
    &:hover{
      background: #f0f0f0;
      cursor: pointer;
    }
    .item-photo-main{
      width: 32px;
      height: 32px;
      background: var(--c-themeColor);
      border-radius: 100%;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 8px;
      font-size: 12px;
    }
    .item-select-img{
      width: 16px;
      height: 16px;
      margin-left: 10px;
    }
    .item-user-content{
      height: 100%;
      padding: 5px 0;
      box-sizing: border-box;
      width: calc(100% - 36px - 20px - 16px);
      .item-user-name{
        height: 18px;
        font-size: 14px;
        color: #1F1F1F;
        line-height: 18px;
      }
      .item-tenant-name{
        width: 100%;
        height: 16px;
        margin-top: 4px;
        font-size: 12px;
        line-height: 16px;
        color:#999999;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
}
</style>
