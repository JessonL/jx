<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :before-close="handleClose"
    width="464px"
    :title="isExportTemp ? hussar_t({ key: 'common.importTempDownload', fallbackStr: '导入模板下载' }) : hussar_t({ key: 'common.export', fallbackStr: '导出' })"
    append-to-body
    :close-on-click-modal="false"
    class="__h_export-dialog modal-dialog-container"
    custom-class="modal-dialog-warp dialog-header-border"
  >
    <div class="export-dialog-body">
      <div class="filename">
        <div class="title">{{ hussar_t({ key: 'menu.smsManage.fileName', fallbackStr: '文件名称' }) }}</div>
        <div class="input">
          <el-input
            size="small"
            v-model.trim="filename"
            clearable
            maxlength="36"
            :placeholder="hussar_t({ key: 'navbar.fileNamePlaceholder', fallbackStr: '请输入文件名称' })"
          >
          </el-input>
          <span class="suffix-name">.xlsx</span>
        </div>
      </div>
      <div class="search-box">
        <div class="title">
          <span v-if="isExportTemp">{{hussar_t({key: 'navbar.templatePlaceholder', fallbackStr: '请选择模板字段'})}}</span>
          <span v-else>{{hussar_t({key: 'navbar.exportPlaceholder', fallbackStr: '请选择导出字段'})}}</span>
        </div>
        <div class="input">
          <el-input
            size="small"
            prefix-icon="el-icon-search"
            v-model="searchTxt"
            clearable
            :placeholder="hussar_t({ key: 'navbar.searchPlaceholder', fallbackStr: '请输入搜索字段' })"
          >
          </el-input>
        </div>
      </div>
      <div class="field-list-box">
        <div class="check-all" v-if="!searchTxt">
          <el-checkbox
            v-model="checkedAll"
            :indeterminate="checkIndeterminate"
            @change="handleCheckAll"
          >{{ hussar_t({ key: 'processStatus.allSelect', fallbackStr: '全选'}) }}</el-checkbox>
          <span class="checked-num">({{ checkedLeafIds.length }}/{{ allLeafIdsReal.length }})</span>
        </div>
        <div class="list-content">
          <div class="draggable-container">
            <el-tree
              ref="tree"
              class="column-tree"
              :data="colList"
              node-key="id"
              show-checkbox
              draggable
              :allow-drop="allowDrop"
              :filter-node-method="filterNode"
              @node-drag-end="handleNodeDragEnd"
              @check-change="handleCheckChange"
            >
              <span slot-scope="{ node }">
                <span>{{ node.label }}</span>
                <span class="drag-icon"><DragIcon /></span>
              </span>
            </el-tree>
          </div>
        </div>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <div class="dialog-footer__right">
        <el-button size="small" class="cancel-btn" @click="handleClose">{{ hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</el-button>
        <el-button
          type="primary"
          size="small"
          class="save-btn"
          @click="handleSubmit"
        >
          <span v-if="isExportTemp">{{hussar_t({ key: 'common.download', fallbackStr: '下载' })}}</span>
          <span v-else>{{hussar_t({ key: 'common.export', fallbackStr: '导出' })}}</span>
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import DragIcon from './DragIcon';
import { hussar_t } from 'hussar-i18n';

export default {
  components: {
    DragIcon
  },
  props: {
    dataModelName: {
      type: String,
      default: ''
    },
    dialogVisible: {
      type: Boolean,
      default: false
    },
    // 列
    columns: {
      type: Array,
      default: []
    },
    columnsColsData: {
      type: Object
    },
    propsData: {
      type: Object
    },
    // true为导入模板下载，false为导出
    isExportTemp: {
      type: Boolean,
      default: true
    },
    // true为树形表格
    istree: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    filename: {
      get() {
        return this.dataModelNameCopy || this.dataModelName || '数据';
      },
      set(val) {
        this.dataModelNameCopy = val;
      }
    },
    colList() {
      const self = this;
      function deep(list, flag) {
        return list.map((item) => {
          let children = [];
          if (self.istree ? item.children : item.componentOptions.children) {
            children = deep(self.istree ? item.children : item.componentOptions.children, flag);
          }
          const propsData = self.istree ? item : item.componentOptions.propsData;
          // 显示列禁用复选框
          if (self.istree) {
            return {
              ...propsData,
              label: propsData.label || propsData.title,
              id: self.istree ? propsData.id : `${propsData.label}${propsData.prop}`,
              children,
              disabled: flag
            };
          } else {
            return {
              ...propsData,
              id: self.istree ? propsData.id : `${propsData.label}${propsData.prop}`,
              children,
              disabled: flag
            };
          }
        });
      }
      const hiddenCols = (this.propsData.hiddenCols || []).map((item) => ({
        label: item.title,
        prop: item.field,
        id: self.istree ? item.id : `${item.title}${item.field}`
      }));
      let columnsList = deep(self.istree ? this.propsData.opt_cols : this.columns, this.isExportTemp).concat(hiddenCols);
      function findAndUpdateChecked(colsList, columnsList) {
        return colsList.map((item) => {
          const curCol = columnsList.find(col => self.istree ? item.id === col.id : (item.field === col.prop || (!col.prop && item.label === col.label)));
          if (curCol) {
            return {
              ...item,
              align: curCol.align || '',
              disabled: curCol.disabled || null,
              headerAlign: curCol.headerAlign || '',
              id: curCol.id || curCol.label || '',
              label: curCol.label || curCol.title || '',
              prop: curCol.prop || '',
              resizable: curCol.resizable || null,
              showOverflowTooltip: curCol.showOverflowTooltip || null,
              children: item.children ? findAndUpdateChecked(item.children, curCol.children) : undefined
            };
          } else {
            return {
              ...item,
            }
          }
        });
      }
      if (this.columnsColsData && this.columnsColsData.colsList.length > 0) {
        columnsList = findAndUpdateChecked(this.columnsColsData.colsList, columnsList);
      }
      return columnsList;
    },
    allHiddenColIds() {
      const ids = (this.propsData.hiddenCols || []).map((item) => (`${item.title}${item.field}`));
      return ids;
    },
    allLeafIds() {
      const ids = [];
      function deep(list) {
        return list.forEach((item) => {
          if (item.checked !== false) {
            if (item.children && item.children.length) {
              deep(item.children);
            } else {
              ids.push(item.id);
            }
          }
          if (!item.checked && item.children && item.children.length > 0) {
            deep(item.children);
          }
        });
      }
      deep(this.colList);
      return ids;
    },
    allLeafIdsReal() {
      const ids = [];
      function deep(list) {
        return list.forEach((item) => {
          if (item.children && item.children.length) {
            deep(item.children);
          } else {
            ids.push(item.id);
          }
        });
      }
      deep(this.colList);
      return ids;
    }
  },
  data() {
    return {
      searchTxt: '',
      checkedAll: false,
      checkIndeterminate: false,
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      checkedLeafIds: [],
      dataModelNameCopy: '',
    };
  },
  methods: {
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    handleClose() {
      this.$emit('update:dialogVisible', false);
    },
    handleSubmit() {
      const { tree } = this.$refs;

      function deep(list) {
        const checkedNodes = [];
        list.forEach((item) => {
          const child = {
            label: item.data.label,
            prop: item.data.prop || item.data.field,
            align: item.data.align,
            level: item.level
          };
          if (item.checked || item.indeterminate) {
            if (item.childNodes && item.childNodes.length) {
              child.children = deep(item.childNodes);
            }
            checkedNodes.push(child);
          }
        });
        return checkedNodes;
      }

      const checkedNodes = deep(tree.root.childNodes);
      if (checkedNodes.length === 0) {
        this.$message({ message: this.hussar_t({ key: 'navbar.selectOneCol', fallbackStr: '请至少选择一列' }), type: 'warning' });
        return;
      }
      const columns = checkedNodes;
      const exportOpts = {
        filename: this.filename,
        columns
      };
      if (this.isExportTemp) {
        this.$emit('export', exportOpts);
      } else {
        this.$emit('exportData', exportOpts);
      }
      this.handleClose();
    },
    handleCheckChange() {
      const { tree } = this.$refs;
      const checkedNodes = tree.getCheckedKeys(true);
      this.checkedLeafIds = checkedNodes;
      if (this.allLeafIdsReal.length === checkedNodes.length) {
        this.checkedAll = true;
        this.checkIndeterminate = false;
      } else if (checkedNodes.length) {
        this.checkedAll = false;
        this.checkIndeterminate = true;
      } else {
        this.checkedAll = false;
        this.checkIndeterminate = false;
      }
    },
    handleCheckAll(nVal) {
      const { tree } = this.$refs;
      if (this.isExportTemp) {
        if (nVal) {
          this.checkIndeterminate = false;
          this.allLeafIdsReal.forEach((id) => {
            tree.setChecked(id, nVal);
          });
        } else {
          this.checkIndeterminate = true;
          this.allHiddenColIds.forEach((id) => {
            tree.setChecked(id, nVal);
          });
        }
      } else {
        this.allLeafIdsReal.forEach((id) => {
          tree.setChecked(id, nVal);
        });
      }
    },
    allowDrop(draggingNode, dropNode, type) {
      if (dropNode.parent.id === draggingNode.parent.id && type !== 'inner') {
        return true;
      }
      return false;
    },
    handleNodeDragEnd(draggingNode) {
      const { tree } = this.$refs;
      function deep(node) {
        const { childNodes } = node;
        if (childNodes && childNodes.length) {
          childNodes.forEach((child) => {
            deep(child);
          });
        } else {
          tree.setChecked(node.data, node.checked);
        }
      }
      deep(draggingNode);
    },
  },
  mounted() {
    // this.$nextTick(() => {
    //   this.handleCheckAll(true);
    // });
  },
  watch: {
    searchTxt(val) {
      this.$refs.tree.filter(val);
    },
    allLeafIds: {
      handler(val) {
        this.$nextTick(() => {
          const { tree } = this.$refs;
          // this.handleCheckAll(true);
          if (val && val.length && tree) {
            val.forEach((id) => {
              tree.setChecked(id, true);
            });
          }
        });
      },
      deep: true,
      immediate: true,
    }
  }
};
</script>

<style lang="scss" scoped>
.__h_export-dialog {
  ::v-deep .el-dialog__header {
    height: 42px;
    display: flex;
    align-items: center;
    padding: 0 18px;
    border-bottom: none;
    border-radius: 6px;
    .el-dialog__title {
      font-size: 16px;
      font-weight: 600;
      color: var(--c-titleColor);
    }
    background-color: var(--c-dialogTitleBg);
    .el-dialog__headerbtn {
      top: 10px;
      right: 10px;
    }
  }
  ::v-deep .el-dialog__body {
    padding: 20px;
  }
  ::v-deep .el-dialog__footer{
    border-top: 1px solid var(--c-borderColor);
    padding-top: 20px;
  }
}
.export-dialog-body {
  font-size: 14px;
  color: var(--c-titleColor);
  ::v-deep {
    .el-checkbox__input.is-disabled.is-checked .el-checkbox__inner:after {
      display: inline-block!important;
    }
    .el-input__inner {
      color: var(--c-titleColor);
      border-color: var(--c-borderColor);
      &:hover {
        border-color: var(--c-themeColor);
      }
    }
  }
  .filename {
    display: flex;
    align-items: center;
    .title {
      width: 66px;
    }
    .input {
      flex: 1;
      position: relative;
      .suffix-name{
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
      }
      ::v-deep .el-input__suffix{
        right: 45px
      }
      ::v-deep .el-input__inner{
        padding-right: 70px
      }
    }
  }
  .search-box {
    margin-top: 20px;
    .input {
      margin-top: 10px;
    }
  }
  .field-list-box {
    border: 1px solid var(--c-borderColor);
    border-radius: 3px;
    margin-top: 10px;
    .check-all {
      height: 38px;
      padding-left: 40px;
      display: flex;
      align-items: center;
      border-bottom: 1px solid var(--c-borderColor);
      ::v-deep {
        .el-checkbox__input.is-checked + .el-checkbox__label {
          color: var(--c-titleColor);
        }
        .el-checkbox__label {
          padding-left: 12px;
        }
      }
      .checked-num {
        padding-left: 16px;
        color: var(--c-titleColor);
      }
    }
    .list-content {
      height: 40vh;
      overflow: auto;
      ::v-deep {
        .el-tree__drop-indicator {
          background-color: var(--c-themeColor);
        }
        .el-tree-node__expand-icon.is-leaf {
          visibility: hidden;
          width: 0px;
        }
        .el-tree-node {
          .el-tree-node__content {
            position: relative;
            margin-left: 40px;
            height: 32px;
            &:hover {
              background: var(--c-lineAreaColor);
              .drag-icon {
                background: var(--c-lineAreaColor);
              }
            }
          }
          &:focus {
            .el-tree-node__content {
              background: var(--c-lineAreaColor);
              .drag-icon {
                background: var(--c-lineAreaColor);
              }
            }
          }
        }
        .el-checkbox {
          order: -1;
          margin-right: 0;
        }
      }
      .drag-icon {
        position: absolute;
        top: 0;
        left: -40px;
        width: 40px;
        height: 32px;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        svg {
          width: 14px;
          height: 14px;
        }
      }
    }
  }
}
.save-btn {
  width: 60px;
  height: 32px;
  padding: 0;
  background-color: var(--c-themeColor);
  border-color: var(--c-themeColor);
  &:hover,
  &:focus {
    background-color: var(--c-mouseEnterColor);
  }
}
.cancel-btn {
  width: 60px;
  height: 32px;
  padding: 0;
  background-color: var(--c-cardBg);
  color: var(--c-subTxtColor);
  border-color: var(--c-borderColor);
  &:hover,
  &:focus {
    background-color: var(--c-cardBg);
    color: var(--c-mouseEnterColor);
    border-color: var(--c-mouseEnterColor);
  }
}
.el-checkbox::v-deep .el-checkbox__input.is-checked .el-checkbox__inner,
.el-checkbox::v-deep .el-checkbox__input.is-indeterminate .el-checkbox__inner,
.el-tree.column-tree::v-deep .el-tree-node .el-checkbox__input.is-checked:not(.is-disabled) .el-checkbox__inner{
  background: var(--c-themeColor);
  border-color: var(--c-themeColor);
}
.el-checkbox::v-deep .el-checkbox__input .el-checkbox__inner:hover,
.el-checkbox::v-deep .el-checkbox__input.is-focus .el-checkbox__inner,
.el-tree.column-tree::v-deep .el-tree-node .el-checkbox__input:not(.is-disabled) .el-checkbox__inner:hover,
.el-tree.column-tree::v-deep .el-tree-node .el-checkbox__input.is-focus:not(.is-disabled) .el-checkbox__inner {
  border-color: var(--c-themeColor);
}
</style>
