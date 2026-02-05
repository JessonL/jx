<template>
  <el-dialog
    :title="hussar_t({ key: 'navbar.changeOrg', fallbackStr: '切换组织岗位'})"
    :visible.sync="switchDialog"
    :append-to-body="true"
    :close-on-click-modal="false"
    :before-close="closeDialog"
    class="lcdp-dialog switch-dialog"
  >
    <div class="post-list" v-loading="listLoading" v-if="isEmpty">
      <div v-for="(item,index) in list" :key="index" class="post-item" :class="{ active: index === currentIndex }" @click="checkPost(item,index)">
        <i class=" font_family icon-hussar_organ icon-left" />
        <!--        <svg-icon icon-class="switch-org-post" class="icon-left" />-->
        <span :title="textDescription(item)">{{ textDescription(item) }}</span>
        <i class="el-icon-check icon-right" v-if="index === currentIndex" />
      </div>
    </div>
    <base-empty v-else />
    <span slot="footer" class="dialog-footer">
      <div class="btn-box">
        <el-button class="dialog-cancel" @click="closeDialog">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
        <el-button
          class="dialog-save"
          :disabled="dialogBtnDisabled"
          @click="switchPost"
        >{{ hussar_t({ key: 'common.confirm', fallbackStr: '确定'}) }}</el-button>
      </div>
    </span>
  </el-dialog>
</template>
<script>
import { hussarAxiosRequestUtils } from 'hussar-base';
import { baseEmpty } from 'hussar-common';
import { orgPostApi } from '@/api/authority/forgetPwdApi';

export default {
  name: 'SwitchOrgPost', // 切换组织岗位
  components: {
    baseEmpty
  },
  data() {
    return {
      switchDialog: false,
      dialogBtnDisabled: false,
      listLoading: false,
      list: [],
      // 当前点击的列表的索引
      currentIndex: -1,
      // 选择的组织岗位
      currentData: undefined,
      isEmpty: true,
      // 当前应用的组织岗位信息
      defaultUserInfo: {
        struId: '',
        postId: ''
      }
    };
  },
  computed: {
    textDescription() {
      return function (val) {
        // 去除头部的/
        const organFname = val.organFname.substring(1);
        if (!val.postName) return organFname;
        if (!val.organFname) return val.postName;
        return organFname + '-' + val.postName;
      };
    }
  },
  methods: {
    async openDialog() {
      this.list = [];
      this.switchDialog = true;
      this.getUserInfo().then((currentUserInfo) => {
        this.initList(currentUserInfo);
      });
    },
    // 获取当前用户信息
    getUserInfo() {
      return new Promise(async (resolve, reject) => {
        this.listLoading = true;
        this.dialogBtnDisabled = true;
        const { data } = await hussarAxiosRequestUtils.getAction(orgPostApi.getInformation, {}, { openEncrypt: true });
        resolve(data);
      });
    },
    // 获取用户组织岗位列表
    initList(currentUserInfo) {
      hussarAxiosRequestUtils.getAction(orgPostApi.getUserOrganPostList).then(res => {
        if (res.code === 10000) {
          this.list = res.data;
          if (!this.list.length) {
            this.isEmpty = false;
          }
          this.defaultUser(res.data, currentUserInfo);
        }
      }).finally(() => {
        this.listLoading = false;
        this.dialogBtnDisabled = false;
      });
    },
    // 默认勾选当前身份
    defaultUser(listData, currentUserInfo) {
      // 赋值当前登录用户身份信息
      this.defaultUserInfo.struId = currentUserInfo.extendUserMap.deptId || null;
      this.defaultUserInfo.postId = currentUserInfo.extendUserMap.postId || null;
      const currentPostId = currentUserInfo.extendUserMap.postId || null;
      const currentStruId = currentUserInfo.extendUserMap.deptId || null;
      listData.forEach((item, index) => {
        if (item.postId === currentPostId && item.struId === currentStruId) {
          this.checkPost(item, index);
        }
      });
    },
    // 选择身份
    checkPost(val, index) {
      this.currentIndex = index;
      this.currentData = val;
    },
    // 切换身份
    switchPost() {
      const params = {
        struId: this.currentData.struId,
        postId: this.currentData.postId
      };
      // 判断当前选择用户身份与当前登录用户身份是否一致
      if (this.defaultUserInfo.struId === params.struId && this.defaultUserInfo.postId === params.postId) {
        // 一致，关闭弹窗
        this.closeDialog();
      } else {
        // 不一致，关闭弹窗，切换身份，刷新浏览器
        hussarAxiosRequestUtils.postAction(orgPostApi.switchUserIdentity, params).then(res => {
          if (res.code === 10000) {
            this.closeDialog();
            // this.$message({
            //   message: '切换成功',
            //   type: 'success'
            // });
            // 刷新浏览器
            window.location.reload();
          }
        });
      }
    },
    closeDialog() {
      Object.assign(this.$data, this.$options.data());
      this.switchDialog = false;
    }

  }
};
</script>

<style scoped lang="scss">

.switch-dialog {

  :deep(.el-dialog) {
    width: 460px;
    height: 468px;
    background: #FFFFFF;
    border: 1px solid #F1F2F3;
    box-shadow: 0 15px 50px 0 #00000033;
    border-radius: 4px;
  }
}

:deep(.el-dialog) {

  .el-dialog__header {
    height: 36px;
    border: none;
    padding: 8px 16px;

    .el-dialog__title {
      font-weight: 500;
      font-size: 14px;
      color: #262626;
    }

  }

  .el-dialog__body {
    height: calc(100% - 100px);
    padding: 8px 40px 24px;
    overflow-y: hidden;
    border: 0;
    &:hover {
      overflow-y: auto;
    }

    .post-list {
      height: calc(100% - 16px);

      .post-item {
        display: flex;
        align-items: center;
        width: 380px;
        height: 56px;
        background: #F8F8F8;
        border-radius: 4px;
        border: 1px solid transparent;
        margin-top: 16px;
        cursor: pointer;

        .icon-left {
          display: inline-block;
          height: 32px;
          line-height: 32px;
          padding: 0px 4px;
          margin: 0px 16px;
          background: #52B1FF;
          border-radius: 4px;
          font-size: 24px;
          color: #fff;
        }
        //.icon-left {
        //  display: inline-block;
        //  width: 32px;
        //  height: 32px;
        //  margin: 12px 16px;
        //  opacity: .8;
        //}

        span {
          width: calc(100% - 112px);
          font-weight: 400;
          font-size: 14px;
          color: #262626;
          overflow: hidden;
          text-overflow:ellipsis;
          word-break: break-all;
          display: -webkit-box;  /*  display: -webkit-box; 必须结合的属性 ，将对象作为弹性伸缩盒子模型显示  */
          -webkit-box-orient: vertical; /*  -webkit-box-orient 必须结合的属性 ，设置或检索伸缩盒对象的子元素的排列方式  */
          -webkit-line-clamp: 2;
        }

        .icon-right {
          vertical-align: top;
          line-height: 56px;
          margin-left: 18px;
          color: #0D8EFF;
          font-size: 16px;
        }
      }

      .active {
        background: #f3f3f399;
        border: 1px solid #0D8EFF;
      }
    }

  }

  .el-dialog__footer {
    padding: 16px;

    .btn-box {
      display: flex;
      align-items: center;
      justify-content: flex-end;

      .el-button {
        width: 60px !important;
        height: 32px !important;
      }

      .dialog-save {
        min-width: 60px;
        width: auto;
        height: 32px;
        line-height: 10px;
        text-align: center;
        font-size: 14px;
        border-radius: 2px;
        box-shadow: none;
        margin-left: 0 !important;
        padding: 0 16px;
        color: #FFFFFF;
        border: 1px solid #2794F8;
        background-color: #2794F8;

        &:focus {
          color: #FFFFFF;
          border: 1px solid #2794F8;
          background-color: #2794F8;
        }

        &:hover {
          background: #54AAF8;
          border: 1px solid #54aaf8;
        }

        &:active {
          background: #2281D9;
          border: 1px solid #2281D9;
        }

        &.is-loading span {
          margin-left: 10px;
        }
      }

      .dialog-cancel {
        min-width: 60px;
        width: auto;
        height: 32px;
        text-align: center;
        line-height: 10px;
        font-size: 14px;
        margin-right: 8px;
        opacity: 1;
        border-radius: 2px;
        box-shadow: none;
        padding: 0 16px;
        color: #A7A7A7;
        border: 1px solid #CCCCCC;
        background-color: #ffffff;

        &:focus {
          color: #A7A7A7;
          border: 1px solid #CCCCCC;
          background-color: #ffffff;
        }

        &:hover {
          color: #54aaf8;
          border: 1px solid #54aaf8;
          background-color: #e9f4fe;
        }

        &:active {
          color: #2281D9;
          border: 1px solid #2281D9;
        }
      }

    }
  }

}
</style>
