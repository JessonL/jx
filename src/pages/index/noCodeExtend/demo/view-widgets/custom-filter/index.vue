<template>
  <div class="demo-button-group">
    <el-button class="all" @click="checkAll" :class="{'is-select': isSelectAll}">全部</el-button>
    <el-button v-for="group in groupInfo" :key="group[fieldName]" :class="[group.key, { 'is-select': group.isSelect }]" @click="changeGroup(group)">
      <div class="button-content">
        <span class="tool-tip-font">{{group[fieldName]}}</span>
        <sup class="tool-tip-num">{{group[num]}}</sup>
      </div>
    </el-button>
  </div>
</template>
<script>

export default {
  name: 'JXDNDemoButton',
  props: {
    provideData: {
      type: Object,
      default: () => {},
    },
    renderKey: {
      type: Number,
      default: 0,
    },
  },
  watch: {
    'provideData.renderKey': {
      handler() {
        this.getSelectItem().then((res) => {
          this.getGroupNum(res);
        });
      }
    },
    'provideData.resetKey': {
      handler() {
        this.checkAll();
      }
    },
  },
  data() {
    return {
      selectButton: [],
      groupInfo: [],
      fieldName: 'input6xhosggut9x',
      num: 'RECORD_ID_agg',
      isSelectAll: false,
      dataQuery: {
        aggFlag: false,
        current: 1,
        size: 20,
        filterConfig: [],
        extQueryConditionDto: [],
      },
      includeArray: ['待提交', '已取消', '已作废', '审批通过', '审批未通过', '审批中'],
    };
  },
  methods: {
    getGroupNum(data) {
      this.provideData.getTableGroup([this.fieldName], [{asc: false, column: this.fieldName}]).then((res) => {
        const needArray = res.data.filter((item) => item[this.fieldName] !== '' && this.includeArray.includes(item[this.fieldName]));
        res.data.forEach((item) => {
          switch (item[this.fieldName]) {
            case '待提交':
              item.key = 'add';
              break;
            case '已取消':
              item.key = 'cancel';
              break;
            case '已作废':
              item.key = 'null';
              break;
            case '审批通过':
              item.key = 'pass';
              break;
            case '审批未通过':
              item.key = 'notPass';
              break;
            case '审批中':
              item.key = 'approve';
              break;
            default:
              break;
          }
          if (data && data.extQueryConditionDto) {
            const needVal = data.extQueryConditionDto.find((key) => key.val === item[this.fieldName] && key.type === 'viewWidgets');
            if (needVal) {
              item.isSelect = true;
            } else {
              item.isSelect = false;
            }
          } else {
            item.isSelect = false;
          }
        });
        this.groupInfo = needArray;
      });
    },
    async checkAll() {
      this.isSelectAll = true;
      this.groupInfo.forEach((item) => {
        item.isSelect = false;
      });
      this.provideData.createLocalforageExt();
      const data = await this.provideData.getFilterDataExt().then((res) => {
        return res;
      });
      if (data) {
        const { extQueryConditionDto } = data;
        const needArray = extQueryConditionDto.filter((item) => item.type !== 'viewWidgets');
        this.provideData.setFilterDataExt({
          ...data,
          extQueryConditionDto: needArray,
        }).then(() => {
          this.provideData.query();
        })
      } else {
        this.provideData.setFilterDataExt({
          ...this.dataQuery,
          extQueryConditionDto: [],
        }).then(() => {
          this.provideData.query();
        })
      }
    },
    async changeGroup(val) {
      val.isSelect = !val.isSelect;
      this.isSelectAll = false;
      this.provideData.createLocalforageExt();
      const data = await this.provideData.getFilterDataExt().then((res) => {
        return res;
      });
      if (data) {
        const { extQueryConditionDto } = data;
        let needArray = [];
        if (extQueryConditionDto) {
          needArray = extQueryConditionDto.filter((item) => item.type !== 'viewWidgets');
          this.groupInfo.forEach((key) => {
            if (key.isSelect) {
              needArray.push({
                field: this.fieldName,
                match: 'OR',
                rule: '_like',
                val: key[this.fieldName],
                type: 'viewWidgets',
              });
            }
          });
        } else {
          this.groupInfo.forEach((key) => {
            if (key.isSelect) {
              needArray.push({
                field: this.fieldName,
                match: 'OR',
                rule: '_like',
                val: key[this.fieldName],
                type: 'viewWidgets',
              });
            }
          });
        }
        this.provideData.setFilterDataExt({
          ...data,
          extQueryConditionDto: needArray,
        }).then(() => {
          this.provideData.query();
        });
      } else {
        const needArray = [];
        this.groupInfo.forEach((key) => {
          if (key.isSelect) {
            needArray.push({
              field: this.fieldName,
              match: 'OR',
              rule: '_like',
              val: key[this.fieldName],
              type: 'viewWidgets',
            });
          }
        })
        this.provideData.setFilterDataExt({
          ...this.dataQuery,
          extQueryConditionDto: needArray,
        }).then(() => {
          this.provideData.query();
        })
      }
    },
    async getSelectItem() {
      this.provideData.createLocalforageExt();
      return new Promise((resolve, reject) => {
        this.provideData.getFilterDataExt().then((value) => {
          resolve(value);
        }).catch((err) => {
          reject(err);
        });;
      });
    },
  },
  mounted() {
    console.log('自定义视图组件');
    this.isSelectAll = true;
    this.getSelectItem().then((res) => {
      this.getGroupNum(res);
    });
  }
};
</script>
<style lang="scss">
.demo-button-group {
  .el-button {
    margin-right: 8px;
    position: relative;
    padding: 8px 12px;
    height: 32px;
    width: 75px;
    border-radius: 30px !important;
    background-color: #fff;

    .tool-tip-num {
      right: -10px;
      bottom: 20px;
      color: #fff;
      line-height: 18px;
      width: 18px;
      position: absolute;
      display: inline-block;
      height: 18px;
      border-radius: 18px;
    }

    &.all,&.all:hover {
      border: 1px solid #85b9ed;
      color: #006cd9;
      width: 60px;
      &.is-select {
        border: 1px solid #e4effb;
        background: #e4effb;
      }
    }

    &.add,&.add:hover {
      border: 1px solid #ffda85;
      color: #ffb33f;
      .tool-tip-num {
        background-color: #e6a23c;
      }
      &.is-select {
        background-color: #fff5dd;
        border: 1px solid #fff5dd;
      }
    }

    &.approve,&.approve:hover {
      border: 1px solid #85c9ff;
      color: #0d8eff;
      .tool-tip-num {
        background-color: #0d8eff;
      }
      &.is-select {
        background-color: #e7f4ff;
        border: 1px solid #e7f4ff;
      }
    }

    &.pass,&.pass:hover {
      border: 1px solid #a4e7c8;
      color: #41cc8b;
      width: 85px;

      .tool-tip-num {
        background-color: #41cc8b;
      }
      &.is-select {
        background-color: #e6f9f0;
        border: 1px solid #e6f9f0;
      }
    }

    &.notPass,&.notPass:hover {
      border: 1px solid #f6adad;
      color: #eb5353;
      width: 100px;
      .tool-tip-num {
        background-color: #eb5353;
      }
      &.is-select {
        background-color: #fdebeb;
        border: 1px solid #fdebeb;
      }
    }

    &.cancel,&.cancel:hover {
      border: 1px solid #cdd2d7;
      color: #98a1a9;
      .tool-tip-num {
        background-color: #98a1a9;
      }
      &.is-select {
        background-color: #f1f3f4;
        border: 1px solid #f1f3f4;
      }
    }

    &.null,&.null:hover {
      border: 1px solid #c0a9fa;
      color: #7353eb;
      .tool-tip-num {
        background-color: #7353eb;
      }
      &.is-select {
        background-color: #f0ebfe;
        border: 1px solid #f0ebfe;
      }
    }
  }
}
</style>
