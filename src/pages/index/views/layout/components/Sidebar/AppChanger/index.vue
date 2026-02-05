<template>
  <div class="openChangeAppList">
    <span v-show="!isCollapse" class="cur-title animate-show" :title="curTitle || hussar_t({ key: 'menu.indexHomePage', fallbackStr: '门户首页' })">{{ curTitle || hussar_t({ key: 'menu.indexHomePage', fallbackStr: '门户首页' }) }}</span>
    <el-popover
      :class="isCollapse ? 'is-collapse' : ''"
      placement="right-start"
      width="500"
      ref="popoverRef"
      :append-to-body="false"
    >
      <div>
        <div class="top">
          <div class="homeBtn" @click="changeBack">
            <h-icon
              :data="entry['caidan-shouye1']"
              width="16"
              height="16"
              class="icon-home"
            ></h-icon>
            <span>{{ hussar_t({ key: 'pageIndex.indexHomePage', fallbackStr: '返回门户首页'}) }}</span>
          </div>
          <div class="search-box">
            <el-input
              class="animate-show"
              ref="searchInputRef"
              v-show="isSearchActive"
              v-model="searchName"
              @input="onSearch"
              @blur="closeSearch"
              :placeholder="hussar_t({ key: 'enterKeyFilter', fallbackStr: '请输入关键字过滤' })"
              clearable
            >
              <h-icon
                slot="prefix"
                :data="sousuo"
                width="16"
                height="16"
                class="el-input__icon"
              />
            </el-input>
            <el-tooltip v-show="!isSearchActive" class="item" effect="dark" :content="hussar_t({ key: 'searchAllApps', fallbackStr: '搜索全部应用' })" placement="bottom">
              <div class="open-icon" @click="openSearch">
                <h-icon
                  :data="sousuo"
                  width="16"
                  height="16"
                  class="icon-search"
                />
              </div>
            </el-tooltip>
          </div>
        </div>
        <j-scrollbar
          type="y"
          :original="false"
          class="application-box"
          style="flex-grow: 1"
          v-loading="loading"
        >
          <el-collapse v-if="!searchName && appCommonList.length" v-model="activeNames">
            <el-collapse-item name="1" class="options">
              <div slot="title" class="title-box">
                <span>{{ hussar_t({ key: 'commonApp', fallbackStr: '常用应用' }) }}</span>
                <span>（{{ appCommonList.length }}）</span>
              </div>
              <div class="app-box">
                <div
                  v-for="item in appCommonList"
                  :key="item.id"
                  class="group-options"
                  @click="clickCommonApp(item)"
                >
                  <div
                    class="svg-div"
                    :style="{ backgroundColor: item.appIconColor }"
                    v-if="item.appIconType === '1'"
                  >
                    <h-icon
                      :data="entry[item.appIcon]"
                      width="22"
                      height="22"
                      class="el-icon-picture picture"
                      color="#fff"
                    />
                  </div>
                  <j-editor-readonly
                    v-else
                    class="svg-div"
                    :content="customIconContent(item.appIcon)"
                  ></j-editor-readonly>
                  <span class="overflow-ellipsis" v-html="transferName(item.appName)" :title="transferName(item.appName)"></span>
                  <div
                    v-if="item.appStatus === '0'"
                    class="deactivate"
                  >
                    {{ hussar_t({ key: 'stopped', fallbackStr: '已停用' }) }}
                  </div>
                </div>
                <div
                  v-if="appCommonList.length === 0"
                  class="empty-box"
                >
                  <span>{{ hussar_t({ key: 'common.noData', fallbackStr: '暂无数据' }) }}</span>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
          <el-collapse v-model="activeNamesAll" @change="collapseChange">
            <el-collapse-item
              class="options"
              v-for="group in searchList"
              :key="group.id"
              :name="group.id"
            >
              <div slot="title" class="title-box">
                <span>{{ group.groupName }}</span>
                <span>（{{ group.sysApplicationList.length ?? 0 }}）</span>
              </div>
              <div class="app-box">
                <div
                  v-for="item in group.sysApplicationList"
                  :key="item.id"
                  class="group-options"
                  @click="clickAppList(item)"
                >
                  <div
                    class="svg-div"
                    :style="{ backgroundColor: item.appIconColor }"
                    v-if="item.appIconType === '1'"
                  >
                    <h-icon
                      :data="entry[item.appIcon]"
                      width="22"
                      height="22"
                      class="el-icon-picture picture"
                      color="#fff"
                    />
                  </div>
                  <j-editor-readonly
                    v-else
                    class="svg-div"
                    :content="customIconContent(item.appIcon)"
                  ></j-editor-readonly>
                  <span class="overflow-ellipsis" v-html="transferName(item.appName)" :title="transferName(item.appName)"></span>
                  <div
                    v-if="item.appStatus === '0'"
                    class="deactivate"
                  >
                    {{ hussar_t({ key: 'stopped', fallbackStr: '已停用' }) }}
                  </div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
          <div
            class="empty-box"
            v-if="!loading && searchList.length === 0 && searchName"
          >
            <span>{{ hussar_t({ key: 'common.noData', fallbackStr: '暂无数据' }) }}</span>
          </div>
        </j-scrollbar>
      </div>
      <el-tooltip
        slot="reference" class="item" effect="dark" :content="
          hussar_t({
            key: 'open_app_list',
            fallbackStr: '打开应用列表',
          })
        " placement="bottom"
      >
        <div class="open-icon">
          <svg-icon icon-class="caidan_application" />
        </div>
      </el-tooltip>
    </el-popover>
  </div>
</template>
<script>
import * as _ from 'lodash';
import { HIcon } from '@hussar/icon-app';
import sousuo from '@hussar/icon-common/data/sousuo.json';
import { getSearchRule, getSearchList } from '../../../../../utils/pinyinSearch.js';
import { hussarAxiosRequestUtils } from 'hussar-base';
import { LayoutApi } from '../../../../../api/app/layoutApi.js';
import entry from '@hussar/icon-app/entry/icons.js';
import { JScrollbar, JEditorReadonly } from '@hussar/components';
import { safeParseJson } from '@hussar/toolbox';
import { SvgIcon } from 'hussar-icon';
export default {
  name: 'AppChanger',
  components: {
    JScrollbar,
    JEditorReadonly,
    HIcon,
    SvgIcon
  },
  props: {
    isCollapse: { type: Boolean, default: false }
  },
  data() {
    return {
      sousuo,
      entry,
      loading: true,
      searchName: '',
      appList: [],
      appCommonList: [],
      searchList: [],
      searchRule: null,
      pinyin: null,
      activeNames: ['1'],
      curTitle: '',
      isSearchActive: false,
      activeNamesAll: [],
      isClickedApp: false // 是否点击过应用
    };
  },
  computed: {
    // activeNames2() {
    //   if (this.searchList.length > 0) {
    //     return this.searchList.map((item) => item.id);
    //   } else {
    //     return [];
    //   }
    // }
  },
  methods: {
    collapseChange(item) {
      this.activeNamesAll = item;
    },
    transferName(name) {
      const searchText = this.searchName.trim();
      if (searchText) {
        return name.replace(new RegExp(searchText, 'gi'), (match) => {
          return `<span style="color: #348fe0;">${match}</span>`;
        });
      } else {
        return name;
      }
    },
    onSearch() {
      this.searchList = getSearchList(this.searchRule, this.searchName, _.cloneDeep(this.appList));
    },
    customIconContent(data) {
      const url = process.env.NODE_ENV === 'development' ? process.env.VUE_APP_HUSSAR_BACK_PATH : window.location.origin;
      return `<figure class="image app-icon"><img style="aspect-ratio:22/22;" src="${url}/public_release/file/attachment/showPicture?image=${data}" width="22" height="22"></figure>`;
    },
    closeSearch() {
      if (!this.searchName) this.isSearchActive = false;
    },
    openSearch() {
      this.isSearchActive = true;
      this.$nextTick(() => {
        this.$refs.searchInputRef.focus();
      });
    },
    openPopover() {
      this.getCommonAppList();
      this.getAppList();
    },
    getCommonAppList() {
      this.appCommonList = [];
      hussarAxiosRequestUtils.getAction(LayoutApi.getCommonAppList, { platform: '1' }).then((res) => {
        if (res.code === 10000) {
          this.appCommonList = res.data;
        }
      });
    },
    getAppList() {
      this.loading = true;
      this.appList = [];
      hussarAxiosRequestUtils.getAction(LayoutApi.getAppList, { appName: '' }).then((res) => {
        if (res.code === 10000) {
          this.appList = res.data;
          this.searchList = res.data || [];
          this.loading = false;
          let noGroupAppList = [];
          if (this.searchList && this.searchList.length > 0) {
            for (const el of this.searchList) {
              el.groupName = this.i18nGroupName(el);
              if (el.sysApplicationList && el.sysApplicationList.length > 0) {
                noGroupAppList = noGroupAppList.concat(el.sysApplicationList);
              }
              this.activeNamesAll.push(el.id);
            }
          }
          for (const el of noGroupAppList) {
            el.appName = this.i18nAppName(el);
          }
          getSearchRule(noGroupAppList, this.searchRule, this.pinyin);
        }
      });
    },
    async changeBack() {
      if (this.isClickedApp) {
        await this.$store.dispatch('GenerateMenu', { backHome: true });
        this.curTitle = this.hussar_t({ key: 'menu.indexHomePage', fallbackStr: '门户首页' });
      }
      this.$refs.popoverRef.showPopper = false;
      this.isClickedApp = false;
    },
    async clickCommonApp(val) {
      await this.$store.dispatch('GenerateMenu', { appId: val.appId });
      this.curTitle = val.appName;
      this.$refs.popoverRef.showPopper = false;
      this.isClickedApp = true;
    },
    async clickAppList(val) {
      await this.$store.dispatch('GenerateMenu', { appId: val.id });
      this.curTitle = val.appName;
      this.$refs.popoverRef.showPopper = false;
      this.isClickedApp = true;
    },
    i18nAppName(item) {
      const i18nKeys = safeParseJson(item.i18nKeys, {});
      return this.hussar_t({ key: i18nKeys.appName || '', fallbackStr: item.appName });
    },
    i18nGroupName(item) {
      const i18nKeys = safeParseJson(item.i18nKeys, {});
      return this.hussar_t({ key: i18nKeys.groupName || '', fallbackStr: item.groupName });
    },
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
    }
  },
  mounted() {
    this.openPopover();
    this.importDeps(); // 引入组件
  }
};
</script>
<style lang="scss">
.openChangeAppList{
  margin-top: 8px;
  margin-bottom: 2px;
  padding-left: 12px;
  padding-right: 23px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .cur-title{
    flex-grow: 1;
    padding-right: 15px;
    padding-top: 1px;
    font-size: 16px;
    color: #1F1F1F;
    letter-spacing: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .is-collapse{
    padding-left: 1px;
  }
  .is-collapse>.el-popover{
    left: 40px !important;
  }
  .el-popover {
    padding: 16px;
    margin: 0 !important;
    top: 48px !important;
    left: 216px !important;
    // max-height: calc(100% - 48px);
    .popper__arrow, .popper__arrow::after{
      display: unset !important;
    }
    .popper__arrow{
      top: 12px !important
    }
    .top{
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .homeBtn{
      height: 32px;
      background: #E9F4FF;
      border-radius: 4px;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 12px;
      padding-left:30px;
      padding-right:30px;
      cursor: pointer;
      &:hover {
        background-color: #F0F0F0;
      }
      .icon-home {
        width: 16px;
        height: 16px;
        padding-right: 8px;
        fill: currentColor;
        color: var(--c-themeColor);
        box-sizing: content-box;
      }
      span{
        font-size: 14px;
        color: var(--c-themeColor);
        letter-spacing: 0;
      }
    }
    .search-box {
      flex-grow: 1;
      display: flex;
      justify-content: flex-end;
      .el-input {
        .el-input__prefix {
          left: 6px;
          line-height: 30px;
          color: #bfbfbf;
        }
        .el-input__inner {
          padding-left: 28px;
          line-height: 32px;
          height: 32px;

          &:hover,
          &:focus {
            border-color: var(--c-themeColor);
          }
          &::placeholder {
            color: #bfbfbf;
          }
        }
        .el-input__icon {
          line-height: 32px;
        }
      }
    }
    .application-box {
      max-height: calc(100vh - 130px);
      margin-top: 15px;
      .options {
        margin-bottom: 15px;
        .title-box {
          flex: 1 0 90%;
          order: 1;
          padding-left: 8px;
          span:first-child{
              color: #1F1F1F;
            }
          span:not(:first-child){
              color: #999999;
            }
        }
        .el-collapse-item__header {
            flex: 1 0 auto;
            order: -1;
            height: 20px;
            line-height: 20px;
            font-size: 14px;
            letter-spacing: 0;
            border: none;
          }
        .el-collapse-item__arrow.is-active{
          transform: unset;
        }
        .el-collapse-item__arrow.el-icon-arrow-right{
          position: relative;
        }
        .el-icon-arrow-right:before {
          content: "";
          position: absolute;
          right: -10px;
          top: -4px;
          transform: translateX(-50%);
          border-style: solid;
          border-width: 4px 0 4px 4px;
          border-color: transparent transparent transparent #999;
        }
        .el-icon-arrow-right.is-active:before {
          content: "";
          position: absolute;
          right: -14px;
          top: -2px;
          transform: translateX(-50%);
          border-style: solid;
          border-width: 4px 4px 0 4px;
          border-color: #999 transparent transparent transparent;
        }
        .el-collapse-item__wrap{
          border: none;
          .el-collapse-item__content{
            padding: 0;
          }
        }
        .app-box{
          display: flex;
          flex-wrap: wrap;
          margin-top: 6px;
          .group-options {
            position: relative;
            height: 92px;
            width: 116px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;

            &:hover {
              background: #F0F0F0;
              border-radius: 4px;
            }

            &:focus {
              background: #F0F0F0;
              border-radius: 4px;
            }

            .svg-div {
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 4px;

              figure.app-icon {
                margin: 0 !important;
                min-width: 32px !important;
              }
            }
            .deactivate {
              position: absolute;
              top: 40px;
              left: 49px;
              width: 36px;
              color: #ffffff;
              font-size: 8px;
              text-align: center;
              vertical-align: middle;
              background: #ff4d4f;
              border: 1px solid #ffffff;
              border-radius: 8px;
              box-sizing: content-box;
            }

            .overflow-ellipsis {
              max-width: 100px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              font-weight: 400;
              font-size: 12px;
              line-height: 16px;
              color: #1F1F1F;
              letter-spacing: 0;
              margin-top: 8px;
            }
          }
        }
      }
      .el-collapse:last-child .options:last-child{
        margin-bottom: 0;
      }
      .empty-box {
        width: 100%;
        font-weight: 400;
        font-size: 14px;
        color: #66717a;
        text-align: center;
        line-height: 48px;
      }
    }
  }
  .open-icon{
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    border-radius: 4px;
    cursor: pointer;
    .svg-icon{
      width: 24px;
      height: 24px;
      fill: #999;
    }
    svg path {
      fill: #999;
    }
    &:hover{
      background-color: #F0F0F0;
      svg path,.svg-icon{
        fill: var(--c-themeColor);
      }
    }
  }
  .animate-show {
    animation: show 0.3s;
  }
  @keyframes show {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
}
</style>
