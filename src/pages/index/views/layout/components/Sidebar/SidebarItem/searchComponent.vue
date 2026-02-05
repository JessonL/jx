<template>
  <div class="mainArea">
    <el-input v-model="searchText" clearable @clear="clearSearch" @keyup.enter.native="getMenus" :placeholder="hussar_t({ key: 'common.query1', fallbackStr: '搜索'})">
      <i slot="prefix" class="el-icon-search search searchIcon" style="cursor: pointer;" @click="getMenus"></i>
    </el-input>
  </div>
</template>
<script>
import * as _ from 'lodash';
export default {
  name: 'SearchComponent',
  props: {
    searchList: {
      type: Array,
      required: true,
    }
  },
  data() {
    return {
      searchText: '',
      routerList: [],
      returnList: [],
      openIndex: [],
      searchRule: null,
      pinyin: null
    };
  },
  created() {
    this.importDeps(); // 引入组件
  },
  methods: {
    async importDeps() {
      try {
        const flexSearch = await this.dyFlexSearch();
        const { pinyin } = await this.dyHussarPinyinPro();
        // 成功加载后，将组件对象赋值给data中的setFormDataFilter,setFormFieldPermission
        this.pinyin = pinyin;
        this.$nextTick(() => {
          this.searchRule = flexSearch.default.Index({
            language: 'cn',
            preset: 'score',
            charset: 'chinese:extra',
            tokenize: 'full',
            resolution: 9,
          });
        });
      } catch (error) {
        console.error(this.hussar_t({ key: 'role.failedLoad', fallbackStr: '动态加载零代码包失败：' }), error);
      }
    },
    async getMenus() {
      this.searchText = this.searchText.trim();
      const showMenuList = [];
      this.openIndex = [];
      if (this.searchText == '' || this.searchText == undefined || this.searchText == null) {
        this.$emit('success', this.searchList, this.openIndex, false);
      } else {
        const filterMenus = _.cloneDeep(this.searchList);
        filterMenus.forEach((item) => {
          if (!item.hidden) {
            showMenuList.push(item);
          }
        });
        await this.getSearchRule(showMenuList);
        await this.filterMenus(showMenuList);
        this.$emit('success', this.returnList, this.openIndex, true);
      }
    },
    clearSearch() {
      this.searchText = '';
      this.getMenus();
    },
    async filterMenus(list) {
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        // 查询结果
        const result = await this.searchRule.search(this.searchText);
        if (result.includes(item.menuId)) {
          this.openIndex.unshift(item.menuId);
          if (item.children && item.children.length > 0) {
            item.children.forEach((child) => {
              this.openIndex.unshift(child.menuId);
            });
          }
          continue;
        } else if (item.children && item.children.length > 0) {
          await this.filterMenus(item.children);
          let flag = true;
          for (let j = 0; j < item.children.length; j++) {
            const child = item.children[j];
            if (!child.hidden) {
              flag = false;
            }
            this.$set(item, 'hidden', flag);
            if (!flag) {
              this.openIndex.unshift(item.menuId);
            }
          }
        } else {
          if (item.hidden) {
            item.hidden = true;
          } else {
            this.$set(item, 'hidden', true);
          }
        }
      }
      this.returnList = list;
    },
    // 拼音查询和首字母查询
    async getSearchRule(list) {
      for (const item of list) {
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          const id = item.menuId;
          const label = item.meta.title;
          // 添加汉字
          this.searchRule.add(id, label);
          // 获取拼音首字母
          this.searchRule.append(id, this.pinyin(label, { pattern: 'first', toneType: 'none', type: 'array' }).join(''));
          // 添加拼音全拼搜索
          this.searchRule.append(id, this.pinyin(label, { toneType: 'none', type: 'array' }).join(''));

          // 拼音全拼 加空格
          this.searchRule.append(id, this.pinyin(label, { toneType: 'none' }));
          // 添加首字母 空格
          this.searchRule.append(
            id,
            this.pinyin(label, {
              pattern: 'first',
              toneType: 'none',
            })
          );
        }
        if (item.children && item.children.length > 0) {
          await this.getSearchRule(item.children);
        }
      }
    }
  }
};
</script>
<style scoped lang="scss">
.mainArea{
  width: 100%;
  padding: 10px 12px 4px;
}
::v-deep{
  .el-input__suffix{
    right: 5px!important;
    line-height: 28px;
  }
  .el-input__prefix{
    left:10px!important;
    line-height: 28px;
  }
  .el-input__inner{
    height: 28px!important;
    width: 100% !important;
    background: #fff;
    padding-left: 26px;
    &:hover{
      border-color: var(--c-themeColor) !important;
    }
    &:focus{
      background-color: #ffffff;
    }
  }
  .el-input{
    height: 28px!important;
    width: calc(100% - 16px) !important;
  }
}

</style>
