<!--对应事件【协办办理】-->
<template>
  <el-dialog
    custom-class="workFlow-dialog"
    class="assistedCause-dialog lcdp-dialog jxd_additional lcdp_axe theme-config-front"
    :visible.sync="assistedCauseShow"
    :title="hussar_t({ key: 'common.assistedAdvice', fallbackStr: '协办意见'})"
    width="694px"
    :append-to-body="true"
    :close-on-click-modal="false"
    :before-close="handleClose"
  >
    <!-- 协助原因 -->
    <div class="assistedCause-dialog-body-row-x xzyy">
      <div class="assistedCause-dialog-body-row-right-x">
        <!-- 协助原因输入框 -->
        <div class="causeInput-dialog-body">
          <div class="text-box">
            <el-input
              class="commentTextarea jxd_ins_elTextArea default commentNew"
              type="textarea"
              :rows="6"
              resize="none"
              maxlength="500"
              :placeholder="hussar_t({ key: 'plugins.placeholder', fallbackStr: '请输入'})"
              v-model="comment"
            />
            <div class="bottom-info">
              <div class="total-text"><span>{{ totalText }}</span>/{{hussar_t({ key: 'common.works500', fallbackStr: '500个字'})}}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button class="jxd_ins_elButton default dialog-cancel" @click="handleClose">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
      <el-button class="jxd_ins_elButton default dialog-save" type="primary" @click="handleSave">{{ hussar_t({ key: 'common.confirm', fallbackStr: '确定'}) }}</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { hussarRequest } from 'hussar-base';
import { workFlowApi } from '@/api/flow/workFlowApi';
import * as HussarRouter from '@/utils/HussarRouter';

export default {
  name: 'AssistedCause',
  props: {
    assistedCauseShow: Boolean,
    flowEventData: Object,
    taskId: String
  },
  data() {
    return {
      // 协办意见内容
      comment: '',
      // 加载
      loading: false,
      // 总字数
      totalText: 0,
      // 控制popover显隐
      visible: false
    };
  },
  watch: {
    // 父组件传参
    assistedCauseShow: {
      handler(n) {
        // 每次打开协办意见弹窗时，初始化数据
        if (n) {
          this.init();
        }
      },
      deep: true
    },
    // 监控协办意见
    comment() {
      this.totalText = this.comment.length;
    }
  },
  methods: {
    // 保存发起协办弹窗数据
    handleSave() {
      const self = this;
      const data = { ...this.flowEventData };
      const url = data.url;
      const pageCloseBoolean = data.pageCloseBoolean;
      const changePagePath = data.changePagePath;
      data.comment = this.comment;
      data.taskId = this.taskId;
      const isEmpty = true;
      if (isEmpty) {
        // 参数
        const data = {
          taskId: this.taskId ? this.taskId : '',
          comment: this.comment
        };
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        hussarRequest.postJson(workFlowApi.completeAssistTask, data).then((res) => {
          if (res.code === 200 || res.code === 10000) {
            const pathObj = {
              path: changePagePath,
              query: {
                refresh: true
              }
            };
            self.$emit('showAssistedCauseExecuteFunction');
            HussarRouter.showMsg(this, this.hussar_t({ key: 'common.assistedSuccess', fallbackStr: '办理协办成功'}), 'success');
            self.handleClose();
            HussarRouter.returnPage(self, pathObj, 2, pageCloseBoolean);
          } else {
            HussarRouter.showMsg(this, res.msg, 'error');
          }
          loading.close();
        }).catch((e) => {
          console.log(e);
          HussarRouter.showMsg(this, e.msg, 'error');
          loading.close();
        });
      } else {
        HussarRouter.showMsg(this, this.hussar_t({ key: 'common.assistedCanNotEmpty', fallbackStr: '协办意见不能为空'}), 'warning');
        self.$emit('showAssistedCauseExecuteFunction');
      }
    },
    // 关闭发起协办弹窗
    handleClose() {
      this.$emit('close');
    },
    // 初始化方法
    init() {
      this.comment = '';
    }
  },
  mounted() {
    // 初始化
    this.init();
  }
};
</script>

<style rel="stylesheet/scss" lang="scss">
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
@import '~@/assets/css/workFlow.scss';
::v-deep .workFlow-dialog {
  height: 521px;
  .el-dialog__body {
    padding: 15px 16px 0;
  }
}
.causeInput-dialog-body {
  height: 100%;
  .text-box{
    height: calc(100% - 150px);

    .commentTextarea{
      height: 100%;

      ::v-deep .el-textarea__inner {
        height: 100%;
        padding: 10px 15px 40px 15px;
      }
    }

    .commentNew{
      width: 662px;
      height: 389px;
      border: 1px #D5D9DC;
    }

  }

  .selectType {
    margin-top: 18px;
    width: 100%;
    overflow: hidden;
    display: flex;

    > span {
      width: 70px;
    }

    > div {
      width: calc(100% - 95px);
      display: flex;
      flex-direction: column;
      margin-left: 25px;
      margin-bottom: 0;

      > .el-radio:not(:nth-child(3)) {
        margin-bottom: 16px;
      }
    }
  }
  .total-text{
    color:#999999;
  }
  .text-box {
    position: relative;
    .bottom-info {
      position: absolute;
      background: #fff;
      top: 347px;
      height: 40px;
      width: calc(100% - 4px);
      padding: 0 14px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: space-between;
      left: 2px;
      bottom: 1px;
      border-radius: 4px;
    }
  }
}
</style>
<style scoped>
/* -------主题修改样式--------- */
/* 按钮 */
.lcdp_axe.theme-config-front ::v-deep .dialog-cancel {
  background-color: #ffffff;
  color: var(--c-themeColor);
  border: 1px solid var(--c-themeColor);
}
</style>
