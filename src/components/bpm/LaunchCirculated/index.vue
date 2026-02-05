<!--对应事件【发起传阅】-->
<template>
  <el-dialog
    custom-class="workFlow-dialog"
    class="launchCirculated-dialog lcdp-dialog jxd_additional lcdp_axe theme-config-front"
    :visible.sync="launchCirculatedShow"
    :title="hussar_t({ key: 'common.initiatingCirculation', fallbackStr: '发起传阅' })"
    width="694px"
    :append-to-body="true"
    :close-on-click-modal="false"
    :before-close="handleClose"
  >
    <div class="launchCirculated-dialog-body">
      <div
        class="launchCirculated-dialog-body-right"
        :class="{ en: locale === 'en-US' }"
      >
        <!-- 参与者 -->
        <div class="launchCirculated-dialog-body-row cyz">
          <div class="launchCirculated-dialog-body-row-left">{{ hussar_t({ key: 'dataPickerTabs.participant', fallbackStr: '参与者' }) }}</div>
          <div class="launchCirculated-dialog-body-row-right">
            <el-select
              v-model="selTags"
              class="cyz-sel jxd_ins_elDropdownBoxMultiSelection default"
              value-key="id"
              multiple
              :placeholder="hussar_t({ key: 'staffManage.select', fallbackStr: '请选择' })"
              @focus="showRoleTree()"
              :popper-append-to-body="false"
              popper-class="cyz-select"
              style="width: 100%; height: auto; border: #d9d9d9"
              @remove-tag="closeTag"
            >
              <el-option
                v-for="(item, index) in selTag"
                :key="index"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
        </div>
        <!-- 传阅原因 -->
        <div class="launchCirculated-dialog-body-row-x xzyy">
          <div class="launchCirculated-dialog-body-row-left-x">{{ hussar_t({ key: 'common.reasonsForCoCirculation', fallbackStr: '传阅原因' }) }}</div>
          <div class="launchCirculated-dialog-body-row-right-x">
            <!-- 传阅原因输入框 -->
            <div class="causeInput-dialog-body">
              <div class="text-box">
                <el-input
                  class="commentTextarea jxd_ins_elTextArea default commentNew"
                  type="textarea"
                  :rows="6"
                  resize="none"
                  maxlength="500"
                  :placeholder="hussar_t({ key: 'plugins.placeholder', fallbackStr: '请输入' })"
                  v-model="comment"
                />
                <div class="bottom-info">
                  <div class="total-text">
                    <span>{{ totalText }}</span>
                    /{{ hussar_t({ key: 'common.works500', fallbackStr: '500个字' }) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 底部按钮 -->
    <div
      slot="footer"
      class="dialog-footer"
    >
      <el-button
        class="jxd_ins_elButton default dialog-cancel"
        @click="handleClose"
      >
        {{ hussar_t({ key: 'common.cancel', fallbackStr: '取消' }) }}
      </el-button>
      <el-button
        class="jxd_ins_elButton default dialog-save"
        type="primary"
        @click="handleSave"
      >
        {{ hussar_t({ key: 'common.confirm', fallbackStr: '确定' }) }}
      </el-button>
    </div>
    <select-participants-dialog
      :taskId="taskId"
      ref="selectdialog"
      @close="roleTreeVisibleShow = false"
      :role-tree-visible="roleTreeVisibleShow"
      @handleTreeSave="getDialog"
    />
  </el-dialog>
</template>

<script>
import Vue from 'vue';
import { hussarRequest } from 'hussar-base';
import { getLocale } from '@hussar/plugin-i18n';
import { workFlowApi } from '@/api/flow/workFlowApi';
import * as HussarRouter from '@/utils/HussarRouter';
import SelectParticipantsDialog from '../SelectParticipantsDialog';
import 'perfect-scrollbar/css/perfect-scrollbar.css';

export default {
  name: 'LaunchCirculated',
  components: {
    SelectParticipantsDialog
  },
  props: {
    launchCirculatedShow: Boolean,
    flowEventData: Object,
    taskId: String,
  },
  data() {
    return {
      selTag: [],
      selTagv: [],
      selTags: [],
      nodeList: {
        // 参与者
        assignee: '',
        // 参与者名称
        nodeNames: '',
      },
      // 人员树弹窗显隐标识
      roleTreeVisibleShow: false,
      // 人员树过滤关键字
      filterText: '',
      // 人员树配置
      props: {
        id: 'id',
        label: 'label',
        children: 'childrenList',
        isLeaf: 'isLeaf',
      },
      // 传阅意见内容
      comment: '',
      // 加载
      loading: false,
      treeId: '11', // 默认为11
      treeNode: null,
      treeResolve: null,
      // 控制popover显隐
      visible: false,
      // 总字数
      totalText: 0,
      locale: getLocale(),
    };
  },
  watch: {
    // 父组件传参
    launchCirculatedShow: {
      handler(n) {
        // 每次打开发起传阅弹窗时，初始化数据
        if (n) {
          this.init();
        }
      },
      deep: true,
    },
    selTag: {
      handler(n) {
        const ids = [];
        const names = [];
        n.forEach((item) => {
          ids.push(item.value);
          names.push(item.label);
        });
        this.nodeList.nodeChecked = [...n];
        this.nodeList.assignee = ids.join(',');
        this.nodeList.nodeNames = names.join(',');
      },
      deep: true,
    },
    selTags: {
      handler(n) {
        const tempSelTag = [];
        const ids = [];
        n.forEach((item) => {
          ids.push(item);
        });
        n.forEach((val) => {
          tempSelTag.push(this.selTagv.find((tagv) => tagv.id === val));
        });
        this.selTagv = tempSelTag;
      },
      deep: true,
    },
    // 监控传阅意见
    comment() {
      this.totalText = this.comment.length;
    },
  },
  methods: {
    closeTag(item) {
      if (item && this.nodeList && this.nodeList.assignee) {
        const arr = this.nodeList.assignee.split(',');
        if (arr && arr.length > 0) {
          const itemIndex = arr.findIndex((option) => option === item);
          if (itemIndex !== -1) {
            arr.splice(itemIndex, 1);
          }
          this.nodeList.assignee = arr.join(',');
        }
      }
    },
    // 打开人员树弹窗
    showRoleTree() {
      this.roleTreeVisibleShow = true;
      const val = this.selTagv;
      this.$refs.selectdialog.Reassign(val);
    },
    // 保存发起传阅弹窗数据
    handleSave() {
      const self = this;
      const data = { ...this.flowEventData };
      const pageCloseBoolean = data.pageCloseBoolean;
      const changePagePath = data.changePagePath;
      data.comment = this.comment;
      data.taskId = this.taskId;
      data.assignee = this.nodeList.assignee;
      let isEmpty = false;
      if (this.nodeList.assignee === '') {
        isEmpty = true;
      }
      if (!isEmpty) {
        // 参数
        const data = {
          taskId: this.taskId ? this.taskId : '',
          assignee: this.nodeList.assignee,
          comment: this.comment,
        };
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)',
        });
        hussarRequest
          .postJson(workFlowApi.ccTask, data)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              const pathObj = {
                path: changePagePath,
                query: {
                  refresh: true,
                },
              };
              self.$emit('showLaunchCirculatedExecuteFunction');
              HussarRouter.showMsg(this, this.hussar_t({ key: 'common.message12', fallbackStr: '发起传阅成功' }), 'success');
              self.handleClose();
              HussarRouter.returnPage(self, pathObj, 2, pageCloseBoolean);
            } else {
              HussarRouter.showMsg(this, res.msg, 'error');
            }
            loading.close();
          })
          .catch((e) => {
            console.log(e);
            HussarRouter.showMsg(this, e.msg, 'error');
            loading.close();
          });
      } else {
        HussarRouter.showMsg(this, this.hussar_t({ key: 'common.message11', fallbackStr: '参与者不能为空' }), 'warning');
        self.$emit('showLaunchCirculatedExecuteFunction');
      }
    },
    // 关闭发起传阅弹窗
    handleClose() {
      this.$emit('close');
    },
    getDialog(temp) {
      if (temp) {
        this.selTag = temp.selectedObjs;
        this.selTags = temp.objNumbers;
        this.selTagv = temp.numberObjs;
        this.nodeList.assignee = temp.numberObjs.join(',');
      }
    },
    // 初始化方法
    init() {
      this.nodeList = {
        // 节点名称
        nodeName: '',
        // 参与者
        assignee: '',
        // 参与者名称
        nodeNames: '',
        // 选中的树节点
        nodeChecked: [],
      };
      this.filterText = '';
      this.comment = '';
      this.selTag = [];
      this.selTagv = [];
      this.selTags = [];
    },
  },
  mounted() {
    // 初始化
    this.init();
  },
};
</script>

<style rel="stylesheet/scss" lang="scss">
.popCls {
  padding: 12px 0;
}
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
@import '~@/assets/css/workFlow.scss';
::v-deep .workFlow-dialog {
  height: 521px;
  .el-dialog__body {
    padding: 15px 16px 0;
  }
  .launchCirculated-dialog-body {
    display: flex;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    border-radius: 2px;
    @mixin bodyCommon {
      box-sizing: border-box;
      height: 100%;
    }
    $main-padding: 16px;
    .launchCirculated-dialog-body-left {
      @include bodyCommon;
      width: 216px;
      padding: 8px 0 16px;
      border-right: 1px solid #e7e7e7;
      .add-div {
        display: flex;
        align-items: center;
        height: 36px;
        padding-left: $main-padding;
      }
    }
    .launchCirculated-dialog-body-right {
      @include bodyCommon;
      width: 100%;
      padding: 24px 30px;
      &.en {
        .launchCirculated-dialog-body-row-left,
        .launchCirculated-dialog-body-row-left-x {
          width: 166px;
        }
      }
      .launchCirculated-dialog-body-row {
        display: flex;
        align-items: center;
        width: 100%;
        &:not(:last-child) {
          margin-bottom: 24px;
        }
        .launchCirculated-dialog-body-row-left {
          min-width: 56px;
          margin-right: 12px;
          text-align: right;
          min-width: 56px;
        }
        .launchCirculated-dialog-body-row-right {
          width: calc(100% - 68px);
          .el-input-number {
            .el-input,
            .el-input__inner {
              width: 100% !important;
              text-align: left;
            }
            .el-input__inner {
              box-sizing: border-box;
              padding: 0 8px;
            }
          }
        }
      }
      .launchCirculated-dialog-body-row-x {
        display: flex;
        width: 100%;
        &:not(:last-child) {
          margin-bottom: 24px;
        }
        .launchCirculated-dialog-body-row-left-x {
          margin-right: 12px;
          text-align: right;
        }
        .launchCirculated-dialog-body-row-right-x {
          width: calc(100% - 68px);
          .el-input-number {
            .el-input,
            .el-input__inner {
              width: 100% !important;
              text-align: left;
            }
            .el-input__inner {
              box-sizing: border-box;
              padding: 0 8px;
            }
          }
        }
      }
    }
  }
  .el-table-column--selection .cell {
    padding: 0 10px;
  }
}
::v-deep .cyz-sel {
  .cyz-select,
  .el-input__icon.el-icon-arrow-up {
    display: none;
  }
  .el-tag__close.el-icon-close {
    font-size: 14px;
    background: transparent;
    &:hover {
      color: #2794f8;
    }
  }
}
.causeInput-dialog-body {
  height: 100%;
  .text-box {
    height: calc(100% - 150px);

    .commentTextarea {
      height: 100%;

      ::v-deep .el-textarea__inner {
        height: 100%;
        padding: 10px 15px 40px 15px;
      }
    }
    .commentNew {
      width: 100%;
      height: 300px;
      border: #d5d9dc;
    }
  }

  .selectType {
    display: flex;
    width: 100%;
    margin-top: 18px;
    overflow: hidden;

    > span {
      width: 70px;
    }

    > div {
      display: flex;
      flex-direction: column;
      width: calc(100% - 95px);
      margin-bottom: 0;
      margin-left: 25px;

      > .el-radio:not(:nth-child(3)) {
        margin-bottom: 16px;
      }
    }
  }
  .total-text {
    color: #999999;
  }
  .text-box {
    position: relative;
    .bottom-info {
      position: absolute;
      top: 259px;
      bottom: 1px;
      left: 2px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-sizing: border-box;
      width: calc(100% - 4px);
      height: 40px;
      padding: 0 14px;
      background: #fff;
      border-radius: 4px;
    }
  }
}
</style>

<style scoped>
/* -------主题修改样式--------- */
/* 按钮 */
.lcdp_axe.theme-config-front ::v-deep .dialog-cancel {
  color: var(--c-themeColor);
  background-color: #ffffff;
  border: 1px solid var(--c-themeColor);
}
/* 输入框 */
.lcdp_axe.theme-config-front ::v-deep .el-input {
  width: 100%;
}
.lcdp_axe.theme-config-front ::v-deep .el-input__inner:hover {
  border-color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front .cyz ::v-deep .el-input__inner {
  padding: 6px 14px !important;
}
.lcdp_axe.theme-config-front .xzyy ::v-deep .el-input__inner {
  padding: 6px 0px !important;
}
.lcdp_axe.theme-config-front ::v-deep .el-input__inner {
  background: none !important;
}
.lcdp_axe.theme-config-front ::v-deep .tree-inp .el-input__inner::placeholder {
  text-align: right;
}
.lcdp_axe.theme-config-front ::v-deep .tree-inp.copy-inp .el-input__inner::placeholder {
  text-align: left;
}
/* 分页 */
.lcdp_axe.theme-config-front ::v-deep .el-pagination.is-background .el-pager li:not(.disabled):hover {
  color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front ::v-deep .el-pagination.is-background .el-pager li:not(.disabled).active {
  color: #ffffff;
  background-color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front ::v-deep .el-pagination .el-pager li.number.active:not(.disabled).active {
  color: var(--c-themeColor);
}

/* 下拉框 */
.lcdp_axe.theme-config-front ::v-deep .el-select .el-input__inner:focus {
  border-color: var(--c-themeColor);
}
/* 计数器 */
.launchCirculated-dialog-body-row-right ::v-deep .el-input__inner:focus {
  border-color: var(--c-themeColor);
}
/* 查询下拉样式 */
.div-label.div-pop:hover {
  color: var(--c-themeColor);
  background-color: var(--c-lineAreaColor);
}
/* 树选择 */
.lcdp_axe.theme-config-front ::v-deep .work-tree .el-tree-node.is-current > .el-tree-node__content {
  color: var(--c-themeColor) !important;
  background: var(--c-lightColor) !important;
}
.lcdp_axe.theme-config-front ::v-deep .lcdp-tree .el-tree-node__content:hover {
  background: var(--c-lightColor) !important;
}
/* 表格 */
.lcdp_axe.theme-config-front ::v-deep .table_box.jxd_ins_elTable.default {
  width: auto;
  border: none;
}
.lcdp_axe.theme-config-front ::v-deep .lcdp-table .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: var(--c-themeColor) !important;
  border-color: var(--c-themeColor) !important;
}
.lcdp_axe.theme-config-front ::v-deep .lcdp-table .el-checkbox__input .el-checkbox__inner:hover {
  border-color: var(--c-themeColor) !important;
}
.workFlow-dialog .node-ul li i:hover {
  color: var(--c-themeColor);
}
/* 单选框 */
.lcdp_axe.theme-config-front ::v-deep .launchCirculated-dialog-body-row-right .jxd_ins_elRadioGroup label.el-radio {
  line-height: 27px;
}
.lcdp_axe.theme-config-front .cont-inp-box ::v-deep .el-input input {
  padding-right: 30px;
}
</style>

