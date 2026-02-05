<!--对应页面【选择转办人】组件，组件-基础-流程-选择转办人-->
<template>
  <el-dialog
    :title="hussar_t({ key: 'common.selectTheTransferee', fallbackStr: '选择转办人' })"
    :visible="consignorDialogVisible"
    custom-class="workFlow-dialog"
    class="consignorDialogVisible lcdp-dialog jxd_additional lcdp_axe theme-config-front"
    width="970px"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="Participant-content">
      <div class="content-right">
        <div class="cont-left">
          <div class="cont-tree">
            <!-- 搜索 -->
            <div class="cont-inp-box">
              <el-popover
                placement="bottom"
                width="258"
                popper-class="popCls"
                trigger="manual"
                v-model="visible"
              >
                <div slot="reference" style="position: relative">
                  <el-input
                    class="tree-inp jxd_ins_elInput default"
                    :class="{'no-bg': isbg}"
                    prefix-icon="el-icon-search"
                    :placeholder="inputSelect === '' ? hussar_t({ key: 'common.enterSelect', fallbackStr: '按Enter键搜索' }) : ''"
                  />
                  <el-input
                    ref="popInp"
                    prefix-icon="el-icon-search"
                    @focus="inpFocus"
                    @blur="isbg = false"
                    v-model="inputSelect"
                    clearable
                    @keyup.enter.native="changeFilter"
                    class="tree-inp copy-inp jxd_ins_elInput default"
                  />
                </div>
                <div class="pop-box" v-clickoutside="closePop" @scroll.passive="handleScroll" ref="popBox">
                  <div v-for="(group, index) in options" :key="index" class="fixed-item">
                    <div class="div-label fixed-title">
                      <span>{{ group.label }}</span>
                      <span
                        class="label-btn"
                        @click="getNewData(group)"
                        v-if="group.options.length > 5"
                      >
                        {{ group.currentLength >= group.options.length ? hussar_t({ key: 'common.putAway', fallbackStr: '收起' }) : hussar_t({ key: 'plugins.moreOperation', fallbackStr: '更多' }) }}
                      </span>
                    </div>
                    <div v-if="group.show">
                      <div v-for="item in group.options" :key="item.id">
                        <div
                          class="div-label div-pop"
                          @click="changeInput(item)"
                        >
                          <span
                            v-for="(it, ind) in item.label"
                            :key="'span' + ind"
                            :style="{color: inputSelect.indexOf(it) > -1 ? 'var(--c-themeColor)' : ''}"
                          >{{ it }}</span>
                        </div>
                      </div>
                    </div>
                    <div v-else class="max-height">
                      <div
                        v-for="item in group.options.slice(0, group.currentLength)"
                        :key="item.id"
                      >
                        <div
                          class="div-label div-pop"
                          @click="changeInput(item)"
                        >
                          <span
                            v-for="(it, ind) in item.label"
                            :key="'span' + ind"
                            :style="{color: inputSelect.indexOf(it) > -1 ? 'var(--c-themeColor)' : ''}"
                          >{{ it }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </el-popover>
            </div>
            <!-- 树结构 -->
            <div class="cont-tree-box" v-if="treeData.length">
              <vue-easy-tree
                ref="tree-normal"
                height="100%"
                :empty-text="hussar_t({key: 'common.noData', fallbackStr: '暂无数据' })"
                @node-click="handleNodeClick"
                :data="treeData"
                :indent="8"
                :item-size="36"
                class="roleTree lcdp-tree work-tree work-tree1 consignorDialog-tree"
                :props="props"
                :default-expand-all="true"
                node-key="id"
                :render-content="renderContent"
                :highlight-current="true"
                v-scrollbar
                @node-collapse="handleNode"
                @node-expand="handleNode"
              />
            </div>
            <!-- 懒加载树 -->
            <div class="cont-tree-box" v-else>
              <vue-easy-tree
                ref="tree-lazy"
                height="100%"
                :empty-text="hussar_t({key: 'common.noData', fallbackStr: '暂无数据' })"
                :key="treeKey"
                @node-click="handleNodeClick"
                :indent="8"
                :item-size="36"
                class="roleTree lcdp-tree work-tree work-tree2 consignorDialog-tree"
                :props="props"
                node-key="id"
                :load="loadNode"
                :render-content="renderContent"
                :highlight-current="true"
                lazy
                v-scrollbar
                @node-collapse="handleNode"
                @node-expand="handleNode"
              />
            </div>
          </div>
          <!-- 用户名称和部门列表 -->
          <div class="cont-table">
            <div class="table-tit">
              {{ tableList.length && JSON.stringify(tableItem) !== "{}" ? tableList[0].parentName : "" }}
              <span v-if="tableList.length && JSON.stringify(tableItem) !== '{}'">（{{ totalCount }}）</span>
            </div>
            <div class="table_box jxd_ins_hTableV1 default">
              <h-table-v1
                :props="PropsData"
                ref="multipleTable"
                :data="tableList"
                :row-key="getRowKey"
                v-loading="tableLoading"
                highlight-current-row
                height="100%"
                @current-change="tableChange"
                tooltip-effect="dark"
                style="width: 100%"
                class="lcdp-table workflow-table"
              >
                <el-table-column label=" " width="30">
                  <template slot-scope="scope">
                    <el-radio
                      v-model="selection"
                      :label="scope.row"
                    ><i /></el-radio>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="label"
                  :label="hussar_t({key: 'onlineUser.userName', fallbackStr: '用户名称' })"
                >
                  <template slot-scope="scope">
                    <span :title="scope.row.label">{{ scope.row.label }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="parentName"
                  :label="hussar_t({key: 'common.dept', fallbackStr: '部门' })"
                >
                  <template slot-scope="scope">
                    <span :title="scope.row.parentName">{{ scope.row.parentName }}</span>
                  </template>
                </el-table-column>
              </h-table-v1>
              <!-- 翻页 -->
              <div class="page-box">
                <el-pagination
                  @current-change="handleCurrentChange"
                  :current-page.sync="currentPage"
                  @size-change="handleSizeChange"
                  :page-size="PageSize"
                  :page-sizes="pageSizes"
                  :pager-count="PageCount"
                  :total="totalCount"
                  layout="total, sizes, prev, pager, next"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- 已选 -->
        <div class="cont-right">
          <div class="list-tit">
            {{ hussar_t({key: 'common.selected', fallbackStr: '已选' }) }}
            <img src="@/assets/icon/clear.png" @click="delAllSelection">
          </div>
          <ul class="node-ul">
            <li v-for="(item, index) in selectList" :key="index">
              <!-- <li v-for="(item, index) in [selection]" :key="index"> -->
              <div class="item-name" :title="item.label">{{ item.label }}</div>
              <i class="el-icon-delete" @click="delSelection(item, index)" />
            </li>
          </ul>
        </div>
      </div>
    </div>
    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button class="dialog-cancel jxd_ins_elButton default" @click="handleClose">{{
        hussar_t({ key: 'common.cancel', fallbackStr: '取消' })
      }}</el-button>
      <el-button class="dialog-save jxd_ins_elButton default" type="primary" @click="confirmSelect">{{
        hussar_t({ key: 'common.confirm', fallbackStr: '确定' })
      }}</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { hussarAxiosRequestUtils, hussarRequest } from 'hussar-base';
import { workFlowApi } from '@/api/flow/workFlowApi';
import * as HussarRouter from '@/utils/HussarRouter';
import VueEasyTree from '@wchbrad/vue-easy-tree';

export default {
  name: 'ConsignorDialog',
  props: {
    consignorDialogVisible: Boolean,
    selectionBackup: Object,
    taskId: String
  },
  components: {
    VueEasyTree
  },
  computed: {},
  data() {
    return {
      // 表格参数
      PropsData: {
        showSelection: false, // 是否显示复选框
        showIndex: false // 序号列
      },
      // 表格加载层
      tableLoading: true,
      // 搜索内容
      searchContent: '',
      // 页码数
      PageCount: 5,
      // 默认显示第几页
      currentPage: 1,
      // 个数选择器（可修改）
      pageSizes: [10, 15, 20, 30],
      // 默认每页显示的条数（可修改）
      PageSize: 10,
      // 选项
      selection: {},
      // 当前页结果
      filterData: [],
      totalCount: 0,
      // 树数据
      treeData: [],
      treeKey: new Date() + 'tree',
      // 人员树配置
      props: {
        id: 'id',
        label: 'label',
        children: 'childrenList',
        isLeaf: 'isLeaf'
      },
      // 用户名称和部门列表
      tableList: [],
      // 表格搜索条件
      tableItem: {},
      // 已选列表
      selectList: [],
      // 控制popover 显隐
      visible: false,
      // 搜索内容
      inputSelect: '',
      filterText: '',
      // 人员名称和组织数组
      options: [],
      isbg: false,
      scrollT: 0,
      selectedResult: []
    };
  },
  methods: {
    // 行数据的key
    getRowKey(row) {
      return row.consignorId;
    },
    // 确认
    confirmSelect() {
      if (this.selectList.length === 0) {
        HussarRouter.showMsg(this, this.hussar_t({ key: 'common.pleaseSelectTheTransferee', fallbackStr: '请选择转办人' }), 'warning');
      } else {
        const sel = this.selectList[0];
        const selectValue = sel.id;
        const names = sel.label;
        this.$emit('comfirm', {
          consignors: selectValue,
          consignorNames: names,
          tableSelects: sel
        });
        this.$emit('close');
      }
    },
    handleSizeChange(val) {
      this.PageSize = val;
      this.currentPage = 1;
      this.getTableList();
    },
    // 显示第几页
    handleCurrentChange(val) {
      // 改变默认的页数
      this.currentPage = val;
      this.getTableList();
    },
    // 关闭页面
    handleClose() {
      this.$emit('close');
      this.$nextTick(() => {
        this.treeData = [];
        this.currentPage = 1;
        this.tableList = [];
        this.options = [];
        this.visible = false;
        this.filterText = '';
        this.inputSelect = '';
        this.selectList = [];
        this.selection = {};
      });
    },
    handleNode() {
      setTimeout(() => {
        document.querySelector('.consignorDialog-tree')._ps.update();
      }, 400);
    },
    // 懒加载树
    loadNode(node, resolve) {
      let id = '10000';
      if (node.level !== 0) {
        id = node.data.id;
      }
      const data = { id };
      hussarRequest
        .get(workFlowApi.dept, data)
        .then((res) => {
          if (res.code === 10000) {
            return resolve(res.data);
          } else {
            HussarRouter.showMsg(this, this.hussar_t({ key: 'common.abnormalAcquisitionOfPersonnelTree', fallbackStr: '获取人员树异常' }), 'error');
          }
        })
        .catch(() => {
          HussarRouter.showMsg(this, this.hussar_t({ key: 'common.abnormalAcquisitionOfPersonnelTree', fallbackStr: '获取人员树异常' }), 'error');
        });
    },
    // 渲染树节点
    renderContent(h, { node }) {
      let iconType = '';
      if (node.level === 1) {
        iconType = 'tree-com';
      } else if (node.level === 2) {
        iconType = 'tree-department';
      } else {
        iconType = 'unit';
      }
      return (
        <div class='tree-div'>
          <span class='staff-tree'>
            <span className='svg-icon'>
              <svg-icon icon-class={iconType} />
            </span>
            {node.label}
          </span>
        </div>
      );
    },
    // 树节点点击
    handleNodeClick(item) {
      this.tableItem = item;
      this.getTableList(item);
    },
    // 清空已选
    delAllSelection() {
      this.$refs.multipleTable.$refs.hTable.setCurrentRow();
      this.selectList = [];
      this.selection = {};
    },
    // 删除已选
    delSelection() {
      this.delAllSelection();
    },
    // 获取焦点
    inpFocus() {
      this.isbg = true;
      if (this.options.length) {
        this.visible = true;
      }
    },
    // 搜索
    changeFilter() {
      this.enterMethod(this.inputSelect);
    },
    // 关闭搜索弹窗
    closePop() {
      if (!this.$refs.popInp.focused) {
        this.visible = false;
      }
    },
    // 模糊查询树的下拉
    enterMethod(query) {
      this.visible = false;
      if (query !== '') {
        this.loading = true;
        hussarRequest
          .postJson(workFlowApi.queryUserTree, {
            organName: query
          })
          .then((res) => {
            if (res.code === 10000) {
              this.options = [];
              this.loading = false;
              const user = [];
              const organ = [];
              this.selectedResult = res.data;
              res.data.forEach((item) => {
                if (item.type === 'user') {
                  user.push(item);
                } else {
                  organ.push(item);
                }
              });
              this.options.push({
                label: `${this.hussar_t({ key: 'common.staff', fallbackStr: '员工' })}（${user.length}）`,
                options: [...user],
                show: false,
                currentLength: 5
              });
              this.options.push({
                label: `${this.hussar_t({ key: 'common.dept', fallbackStr: '部门' })}（${organ.length}）`,
                options: [...organ],
                show: false,
                currentLength: 5
              });
              this.visible = true;
            } else {
              HussarRouter.showMsg(this, this.hussar_t({ key: 'common.abnormalAcquisitionOfPersonnelTree', fallbackStr: '获取人员树异常' }), 'error');
            }
          })
          .catch(() => {
            HussarRouter.showMsg(this, this.hussar_t({ key: 'common.abnormalAcquisitionOfPersonnelTree', fallbackStr: '获取人员树异常' }), 'error');
          });
      } else {
        this.tableItem = {};
        this.getTableList();
      }
    },
    // 点击查询到的列表数据
    changeInput(item) {
      this.filterText = item;
      this.inputSelect = item.label;
      this.visible = false;
    },
    // 获取列表数据
    getTableList(n = this.tableItem) {
      this.tableLoading = true;
      this.tableList = [];
      hussarRequest
        .get(workFlowApi.queryUserListByPageForAct, {
          id: n.id,
          type: n.type,
          size: this.PageSize,
          current: this.currentPage,
          taskId: this.taskId,
        })
        .then((res) => {
          if (res.code === 10000) {
            this.tableList = [...res.data.records];
            this.totalCount = res.data.total;
          }
          this.$nextTick(() => {
            this.tableLoading = false;
          });
        });
    },
    // 添加已选
    tableChange(item) {
      this.selection = item;
    },
    getNewData(group) {
      if (group.currentLength < group.options.length) {
        group.currentLength += 20;
      } else {
        group.currentLength = 5;
      }
    },
    handleScroll() {
      if (this.selectedResult.length > 12) {
        if (this.$refs.popBox) {
          this.scrollT = this.$refs.popBox.scrollTop;
          const user = this.$refs.popBox.getElementsByClassName('fixed-title')[0];
          const organ = this.$refs.popBox.getElementsByClassName('fixed-title')[1];
          if (this.scrollT) {
            const dom = this.$refs.popBox.getElementsByClassName('max-height')[0];
            if (dom) {
              const currentHeight = dom.clientHeight;
              if (this.scrollT > currentHeight) {
                organ.classList.add('fixed-title-item');
                user.classList.remove('fixed-title-item');
              } else if (this.scrollT > 32) {
                user.classList.add('fixed-title-item');
                organ.classList.remove('fixed-title-item');
              } else {
                user.classList.remove('fixed-title-item');
                organ.classList.remove('fixed-title-item');
              }
            }
          } else if (this.scrollT === 0) {
            user.classList.remove('fixed-title-item');
            organ.classList.remove('fixed-title-item');
          }
        }
      }
    }
  },
  watch: {
    // 监控页面显隐
    consignorDialogVisible: {
      handler(n) {
        if (n) {
          this.searchContent = '';
          this.treeKey = new Date() + 'tree';
          this.visible = false;
          this.selection = {};
          this.tableItem = {};
          this.getTableList({});
        }
        this.selection = this.selectionBackup;
        if (this.$refs.multipleTable?.$refs.hTable) {
          this.$refs.multipleTable.$refs.hTable.setCurrentRow(this.selectionBackup);
        }
      },
      deep: true
    },
    // 父组件传参
    selectionBackup() {
      this.selection = this.selectionBackup;
      this.$refs.multipleTable.$refs.hTable.setCurrentRow(this.selectionBackup);
    },
    // 过滤树节点
    filterText: {
      handler(n) {
        this.currentPage = 1;
        if (n === '') {
          this.visible = false;
          this.options = [];
          this.treeData = [];
          this.tableList = [];
          this.tableItem = {};
          this.getTableList();
        } else {
          // 选中的部门，表格显示部门内的人员，刷新树
          // 选中的人员，表格显示选中的人员，刷新树
          this.tableItem = n;
          this.getTableList(n);
          hussarRequest.get(workFlowApi.queryDeptTreeByChildren, { ...n }).then((res) => {
            if (res.code === 10000) {
              if (Object.keys(res.data).length !== 0) {
                this.treeData = [...res.data];
              }
            }
          });
        }
      },
      deep: true
    },
    // 查询条件
    inputSelect: {
      handler(n) {
        if (n === '') {
          this.filterText = '';
        }
      },
      deep: true
    },
    // 选项
    selection: {
      handler(n) {
        if (JSON.stringify(n) !== '{}' && n !== null) {
          this.selectList = [n];
        }
      },
      deep: true
    },
    // 用户名称和部门列表
    tableList: {
      handler(n) {
        if (this.$refs.multipleTable?.$refs.hTable) {
          this.$refs.multipleTable.$refs.hTable.setCurrentRow();
          if (this.selectList.length) {
            const sel = this.selectList[0];
            n.forEach((item) => {
              if (item.id === sel.id) {
                this.$refs.multipleTable.$refs.hTable.setCurrentRow(item);
              }
            });
          }
        }
      },
      deep: true
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
@import "~@/assets/css/workFlow.scss";
.div-label {
  height: 32px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  &.div-pop {
    cursor: pointer;
    &:hover {
      background: #e9f4fe;
      color: #0d8eff;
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
/* 输入框 */
.lcdp_axe.theme-config-front ::v-deep .el-input__inner:hover {
  border-color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front ::v-deep .tree-inp.jxd_ins_elInput.default.el-input.el-input--prefix {
  width: 100%;
  height: 100%;
}
.lcdp_axe.theme-config-front ::v-deep .el-input__inner {
  background: none !important;
}
/* 分页 */
.lcdp_axe.theme-config-front ::v-deep .el-pagination.is-background .el-pager li:not(.disabled):hover{
  color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front ::v-deep .el-pagination.is-background .el-pager li:not(.disabled).active {
  color: #FFFFFF;
  background-color: var(--c-themeColor);
}
/* 输入框 */
.lcdp_axe.theme-config-front ::v-deep .el-input__inner:hover {
  border-color: var(--c-themeColor);
}
.lcdp_axe.theme-config-front ::v-deep .tree-inp.jxd_ins_elInput.default.el-input.el-input--prefix, .tree-inp.copy-inp.jxd_ins_elSelect.default.el-input.el-input--prefix.el-input--suffix {
  width: 100%;
  height: 100%;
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
.lcdp_axe.theme-config-front ::v-deep .table_box.jxd_ins_hTableV1.default {
  border: none;
  width: auto;
}
.lcdp_axe.theme-config-front ::v-deep .lcdp-table .el-radio__input.is-checked .el-radio__inner  {
  border-color: var(--c-themeColor) !important;
}
.lcdp_axe.theme-config-front ::v-deep .lcdp-table .el-radio__input.is-checked .el-radio__inner::after {
  background-color: var(--c-themeColor) !important;
}
.lcdp_axe.theme-config-front ::v-deep  .lcdp-table .el-radio__inner:hover {
  border-color: var(--c-themeColor) !important;
}
.workFlow-dialog .node-ul li i:hover {
  color: var(--c-themeColor);
}
.workFlow-dialog .node-ul li:hover {
  background-color: var(--c-lightColor);
}
.lcdp_axe.theme-config-front .cont-inp-box ::v-deep .el-input input {
  padding-right: 30px;
  padding-left: 30px;
}
.lcdp_axe.theme-config-front .page-box ::v-deep .el-pagination .el-input__inner {
  width: 100%;
}
.lcdp_axe.theme-config-front .page-box ::v-deep .el-pagination .btn-prev, .lcdp_axe.theme-config-front .page-box ::v-deep .el-pagination .btn-next {
  padding-top: 0;
}

.fixed-title-item {
  position: absolute;
  top: 0;
  background-color: white;
  width: calc(100% - 16px);
}
</style>
