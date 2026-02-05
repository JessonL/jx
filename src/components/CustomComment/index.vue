<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <el-dialog
      v-dialogDrag
      v-dialog-drag
      class="customComment-dialog lcdp-dialog"
      :visible.sync="customCommentVisible"
      title="自定义意见"
      width="900px"
      :modal="false"
      :append-to-body="true"
      :close-on-click-modal="false"
      :before-close="handleClose">
    <div class="customComment-dialog-body">
      <div class="body-header">
        <el-input v-model="searchText" placeholder="请输入意见内容" class="searchInput"></el-input>
        <el-button class="body-header-btn" type="primary" @click="handeleQuery">查询</el-button>
        <el-button class="body-header-btn" type="primary" @click="handeleReset">重置</el-button>
        <el-button class="body-header-btn" type="primary" @click="handleClose">关闭</el-button>
      </div>
      <div class="table-header">
        <el-button class="add" icon="el-icon-plus" @click="addData">新增</el-button>
        <el-button class="edit" icon="el-icon-edit" @click="editData">修改</el-button>
        <el-button class="del" icon="el-icon-delete" @click="removeData">删除</el-button>
      </div>
      <div style="height: calc(100% - 50px - 40px - 40px - 10px);">
        <el-table
          border
          :data="tableData"
          height="100%"
          v-loading="isLoading"
          @selection-change="selectChange"
          class="customCommentTable"
          style="width: 100%">
          <el-table-column
            type="selection"
            width="55"
            align="center">
          </el-table-column>
          <el-table-column
            type="index"
            label="序号"
            :index="indexMethod"
            width="80"
            align="center">
          </el-table-column>
          <el-table-column
            prop="opinionModel"
            label="意见内容"
            align="center">
          </el-table-column>
        </el-table>
      </div>
      <el-pagination
        class="customCommentPagination"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[5, 10, 15, 20, 30, 40, 50, 100]"
        :page-size="pageSize"
        layout="jumper, prev, pager, next, sizes, total"
        :total="total">
      </el-pagination>
    </div>
    <el-dialog
      v-dialogDrag
      class="addOrEdit-dialog lcdp-dialog"
      :visible.sync="addOrEditShow"
      :title="addOrEditTitle"
      width="400px"
      :modal="false"
      :append-to-body="true"
      :close-on-click-modal="false"
      :before-close="closeAddOrEdit">
      <div>
        <div>
          <div class="commentText">意见内容</div>
          <div class="commentContent">
            <el-input type="textarea" v-model="commentContent" placeholder="请输入意见内容" :maxlength="200"></el-input>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button class="dialog-cancel-ey" @click="closeAddOrEdit">取消</el-button>
        <el-button class="dialog-save" type="primary" @click="saveAddOrEdit" :disabled="saveAddOrEditDisabled">确定</el-button>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script>
import { v1 as uuid } from 'uuid';
import { hussarRequest } from 'hussar-base';

export default {
  name: 'CustomComment',
  props: {
    customCommentVisible: Boolean,
    strategy: Boolean,
  },
  data() {
    return {
      // 自定义意见表格数据
      tableData: [],
      // 搜索关键字
      searchText: '',
      // 表格是否加载
      isLoading: false,
      // 当前页数
      currentPage: 1,
      // 每页多少条
      pageSize: 10,
      // 总条目数
      total: 0,
      // 新增或修改弹窗的显隐
      addOrEditShow: false,
      // 新增或修改弹窗的标题
      addOrEditTitle: '',
      // 填写的意见内容
      commentContent: '',
      // 表格选中值
      tableChecked: [],
      // 新增或修改弹窗确定按钮禁用状态
      saveAddOrEditDisabled: false,
    }
  },
  watch: {
    customCommentVisible: {
      handler(n) {
        if (n) {
          this.searchText = '';
          this.tableData = [];
          this.isLoading = false;
          this.currentPage = 1;
          this.pageSize = 10;
          this.total = 0;
          this.tableLoad();
        }
      },
      deep: true,
    },
  },
  methods: {
    indexMethod(index) {
      const curpage = this.currentPage;
      const limitpage = this.pageSize;
      return (index + 1) + (curpage - 1) * limitpage;
    },
    // 关闭追加自定义节点弹窗
    handleClose() {
      this.$emit('close');
    },
    // 加载表格数据
    tableLoad() {
      const self = this;
      self.isLoading = true;
      function queryTableData(data) {
        return hussarRequest.get('/opinion/query'
          , data);
      }
      let data = { opinionModel: this.searchText, page: this.currentPage, limit: this.pageSize };
      queryTableData(data).then(res => {
        if (res.code === 200 || 10000) {
          this.tableData = [...res.data.records];
          this.total = res.data.total;
        } else {
          if (self.strategy) {
            top.window.showErrorMessage('查询自定义意见失败');
          } else {
            self.$message.error('查询自定义意见失败');
          }
        }
        self.isLoading = false;
      }).catch(() => {
        if (self.strategy) {
          top.window.showErrorMessage('查询自定义意见异常');
        } else {
          self.$message.error('查询自定义意见异常');
        }
        self.isLoading = false;
      });
    },
    // 查询表格
    handeleQuery() {
      this.currentPage = 1;
      this.tableLoad();
    },
    // 重置表格
    handeleReset() {
      this.searchText = '';
      this.currentPage = 1;
      this.pageSize = 10;
      this.total = 0;
      this.tableLoad();
    },
    // 新增数据
    addData() {
      this.addOrEditTitle = '新增意见';
      this.commentContent = '';
      this.addOrEditShow = true;
    },
    // 修改数据
    editData() {
      if (this.tableChecked.length !== 1) {
        if (this.strategy) {
          top.window.showWarningMessage('请选择一条意见');
        } else {
          this.$message.warning('请选择一条意见');
        }
        return;
      }
      this.addOrEditTitle = '修改意见';
      this.commentContent = this.tableChecked[0].opinionModel;
      this.addOrEditShow = true;
    },
    // 删除数据
    removeData() {
      if (this.tableChecked.length === 0) {
        if (this.strategy) {
          top.window.showWarningMessage('请至少选择一条意见');
        } else {
          this.$message.warning('请至少选择一条意见');
        }
        return;
      }
      const self = this;
      self.$confirm('确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        function delTableData(data) {
          return hussarRequest.get('/opinion/delete'
            , data);
        }
        const idArr = [];
        for (let i = 0; i < self.tableChecked.length; i++) {
          idArr.push(self.tableChecked[i].id);
        }
        let data = { ids: idArr.join(',') };
        delTableData(data).then(res => {
          if (res.code === 200 || 10000) {
            if (self.strategy) {
              top.window.showSuccessMessage('删除成功');
            } else {
              self.$message.success('删除成功');
            }
            if (self.tableData.length === 1 && self.currentPage > 1) {
              self.currentPage -= 1;
            }
            if (self.tableData.length === self.tableChecked.length && self.currentPage > 1) {
              self.currentPage -= 1;
            }
            self.tableLoad();
          } else {
            if (self.strategy) {
              top.window.showErrorMessage('删除失败');
            } else {
              self.$message.error('删除失败');
            }
          }
        }).catch(() => {
          if (self.strategy) {
            top.window.showErrorMessage('删除异常');
          } else {
            self.$message.error('删除异常');
          }
        });
      }).catch(() => {});
    },
    // 改变每页条数
    handleSizeChange(n) {
      this.searchText = '';
      this.pageSize = n;
      this.tableLoad();
    },
    // 改变当前页数
    handleCurrentChange(n) {
      this.searchText = '';
      this.currentPage = n;
      this.tableLoad();
    },
    // 关闭新增或修改弹窗
    closeAddOrEdit() {
      this.addOrEditShow = false;
      this.saveAddOrEditDisabled = false;
    },
    // 保存新增或修改弹窗
    saveAddOrEdit() {
      const self = this;
      if (self.commentContent === '') {
        if (self.strategy) {
          top.window.showWarningMessage('意见内容不能为空');
        } else {
          self.$message.warning('意见内容不能为空');
        }
        return;
      }
      self.saveAddOrEditDisabled = true;
      if (self.addOrEditTitle === '新增意见') {
        function addTableData(data) {
          return hussarRequest.get('/opinion/add'
            , data);
        }
        let data = { opinionModel: self.commentContent };
        addTableData(data).then(res => {
          if (res.code === 200 || 10000) {
            self.addOrEditShow = false;
            if (self.strategy) {
              top.window.showSuccessMessage('新增成功');
            } else {
              self.$message.success('新增成功');
            }
            self.tableLoad();
          } else {
            if (self.strategy) {
              top.window.showErrorMessage('新增失败');
            } else {
              self.$message.error('新增失败');
            }
          }
          self.saveAddOrEditDisabled = false;
        }).catch(() => {
          if (self.strategy) {
            top.window.showErrorMessage('新增异常');
          } else {
            self.$message.error('新增异常');
          }
          self.saveAddOrEditDisabled = false;
        });
      } else if (self.addOrEditTitle === '修改意见') {
        function editTableData(data) {
          return hussarRequest.get('/opinion/update'
            , data);
        }
        let data = { id: self.tableChecked[0].id, opinionModel: self.commentContent };
        editTableData(data).then(res => {
          if (res.code === 200 || 10000) {
            self.addOrEditShow = false;
            if (self.strategy) {
              top.window.showSuccessMessage('修改成功');
            } else {
              self.$message.success('修改成功');
            }
            self.tableLoad();
          } else {
            if (self.strategy) {
              top.window.showErrorMessage('修改失败');
            } else {
              self.$message.error('修改失败');
            }
          }
          self.saveAddOrEditDisabled = false;
        }).catch(() => {
          if (self.strategy) {
            top.window.showErrorMessage('修改异常');
          } else {
            self.$message.error('修改异常');
          }
          self.saveAddOrEditDisabled = false;
        });
      }
    },
    // 表格选中变化
    selectChange(data) {
      this.tableChecked = [...data];
    },
  },
  mounted() {
  }
}
</script>

<style scoped>
.addOrEdit-dialog >>> .el-dialog {
  overflow: hidden !important;;
}
.customComment-dialog-body >>> .customCommentPagination .el-pagination__sizes .el-input--suffix .el-input__suffix {
  top: 4px
}
.customComment-dialog-body >>> .customCommentPagination .el-pager .number {
  font-weight: 500;
}
.customCommentTable.el-table >>> .el-table__body-wrapper table.el-table__body tr td {
  border-bottom: 1px solid #EBEEF5;
}
  .customComment-dialog-body {
    height: 100%;
  }
  .customComment-dialog >>> .el-dialog {
    height: 85%;
    max-height: 85%;
    overflow: hidden !important;
  }
  .customComment-dialog >>> .el-dialog__body {
    height: calc(100% - 45px);
  }
  /*.customComment-dialog >>> .el-dialog__header {*/
  /*  background-color: #2695F9 !important;*/
  /*  display: flex;*/
  /*  align-items: center;*/
  /*  position: relative;*/
  /*}*/
  .addOrEdit-dialog >>> .el-dialog__body {
    height: calc(100% - 98px);
    overflow: auto;
  }
  .customComment-dialog .body-header {
    height: 40px;
    line-height: 40px;
    margin-bottom: 10px;
  }
  .customComment-dialog .searchInput {
    width: 200px;
    margin-right: 16px;
  }
  .customComment-dialog .body-header-btn {
    height: 34px;
    line-height: 0;
    margin-left: 16px;
    border-radius: 2px;
  }
  .customComment-dialog .table-header {
    height: 40px;
    line-height: 40px;
    border-top: 1px solid rgb(232, 234, 236);
    border-bottom: 1px solid rgb(232, 234, 236);
  }
  .customComment-dialog .table-header .el-button {
    height: 41px;
    border-radius: 0;
  }
  .customComment-dialog .table-header .el-button:hover {
    background: rgba(238, 238, 238, 0.4);
  }
  .customComment-dialog .table-header .el-button,
  .customComment-dialog .table-header .el-button:focus,
  .customComment-dialog .table-header .el-button:active {
    background: none;
    border: none;
    box-shadow: none;
  }
  .customComment-dialog .el-button.add:hover {
    color: #13ba1a;
  }
  .customComment-dialog .el-button.del:hover {
    color: #ff4433;
  }
  .customComment-dialog .el-button.add:focus,
  .customComment-dialog .el-button.edit:focus,
  .customComment-dialog .el-button.del:focus {
    color: #606266;
  }
  .customComment-dialog .el-button.edit,
  .customComment-dialog .el-button.del {
    margin-left: 0;
  }
  .customComment-dialog .el-pagination {
    height: 40px;
    line-height: 40px;
    text-align: center;
    margin-top: 10px;
  }
  .customComment-dialog >>> .btn-prev {
    margin-left: 10px;
  }
  .customComment-dialog >>> .btn-next {
    margin-right: 10px;
  }
  .customComment-dialog >>> .el-pagination__sizes {
    margin-right: 15px;
  }
  .customComment-dialog >>> .btn-prev,
  .customComment-dialog >>> .el-pager,
  .customComment-dialog >>> .btn-next,
  .customComment-dialog >>> .el-pagination__total {
    position: relative;
    top: 3px;
  }
  .addOrEdit-dialog .commentText {
    float: left;
    width: 100px;
    height: 80px;
    line-height: 80px;
    text-align: right;
    padding-right: 16px;
  }
  .addOrEdit-dialog .commentContent {
    float: right;
    width: calc(100% - 100px);
    height: 80px;
  }
  .addOrEdit-dialog .commentContent >>> .el-textarea {
    height: 100%;
  }
  .addOrEdit-dialog .commentContent >>> .el-textarea__inner {
    height: 100%;
    border-radius: 0;
  }
  .customComment-dialog.lcdp-dialog >>> .el-table .el-table__row .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: #348fe0;
  }
</style>
