<template>
  <div>
    <el-drawer
      v-if="showDrawer"
      ref="drawerRef"
      :with-header="true"
      :append-to-body="true"
      :destroy-on-close="true"
      :show-close="true"
      :visible.sync="showDrawer"
      size="360px"
      class="app-drawer"
      :wrapper-closable="true"
      direction="ltr"
    >
      <div class="flex flex-col drawer-height">
        <div
          class="drawer-title-box flex flex-up-down"
          @click="openLogin"
        >
          <h-icon
            :data="entry['caidan-shouye1']"
            width="16"
            height="16"
            class="icon-home"
          ></h-icon>
          <span class="title-content">{{ hussar_t({ key: 'unifiedPortal', fallbackStr: '统一门户' }) }}</span>
        </div>
        <div class="search-box">
          <div class="search-label">{{ hussar_t({ key: 'myApp', fallbackStr: '我的应用' }) }}</div>
          <el-input
            v-model="searchName"
            @input="onSearch"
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
        </div>
        <j-scrollbar
          type="y"
          :original="false"
          class="application-box"
          style="flex-grow: 1"
          v-loading="loading"
        >
          <ul
            class="options"
            v-if="!searchName"
          >
            <div class="group-label">{{ hussar_t({ key: 'commonApp', fallbackStr: '常用应用' }) }}</div>
            <li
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
              <span class="overflow-ellipsis">{{ item.appName }}</span>
              <div
                v-if="item.appStatus === '0'"
                class="deactivate"
              >
                {{ hussar_t({ key: 'stopped', fallbackStr: '已停用' }) }}
              </div>
            </li>
            <div
              v-if="appCommonList.length === 0"
              class="empty-box"
            >
              <span>{{ hussar_t({ key: 'common.noData', fallbackStr: '暂无数据' }) }}</span>
            </div>
          </ul>
          <ul
            v-for="group in searchList"
            :key="group.id"
            class="options"
          >
            <div class="group-label">{{ group.groupName }}</div>
            <li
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
              <span class="overflow-ellipsis">{{ item.appName }}</span>
              <div
                v-if="item.appStatus === '0'"
                class="deactivate"
              >
                {{ hussar_t({ key: 'stopped', fallbackStr: '已停用' }) }}
              </div>
            </li>
          </ul>
          <div
            class="empty-box"
            v-if="!loading && searchList.length === 0 && searchName"
          >
            <span>{{ hussar_t({ key: 'common.noData', fallbackStr: '暂无数据' }) }}</span>
          </div>
        </j-scrollbar>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { hussarAxiosRequestUtils } from 'hussar-base';
import { urlParse, safeParseJson } from '@hussar/toolbox';
import * as _ from 'lodash';
import { JScrollbar, JEditorReadonly } from '@hussar/components';
import { getSearchRule, getSearchList } from '../../../../utils/pinyinSearch.js';
import { LayoutApi } from '../../../../api/app/layoutApi.js';
import { HIcon } from '@hussar/icon-app';
import entry from '@hussar/icon-app/entry/icons.js';
import sousuo from '@hussar/icon-common/data/sousuo.json';
export default {
  name: 'ChangeAppDrawer',
  props: {
    customUrl: {
      type: String,
      default: '',
    },
  },
  components: {
    JScrollbar,
    HIcon,
    JEditorReadonly,
  },
  data() {
    return {
      sousuo,
      entry,
      showDrawer: false,
      loading: true,
      searchName: '',
      appList: [],
      appCommonList: [],
      searchRule: null,
      pinyin: null,
      searchList: [],
    };
  },
  methods: {
    onSearch() {
      this.searchList = getSearchList(this.searchRule, this.searchName, _.cloneDeep(this.appList));
    },
    customIconContent(data) {
      const url = process.env.NODE_ENV === 'development' ? process.env.VUE_APP_HUSSAR_BACK_PATH : window.location.origin;
      return `<figure class="image app-icon"><img style="aspect-ratio:22/22;" src="${url}/public_release/file/attachment/showPicture?image=${data}" width="22" height="22"></figure>`;
    },
    openDrawer() {
      this.showDrawer = true;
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
            }
          }
          for (const el of noGroupAppList) {
            el.appName = this.i18nAppName(el);
          }
          getSearchRule(noGroupAppList, this.searchRule, this.pinyin);
        }
      });
    },
    clickCommonApp(val) {
      let urlApp = '/hussarAppFrame/?appId=' + val.appId + '#/form';
      const urlParsed = urlParse(location.href);
      if (urlParsed.searchObject.appId === val.appId && !urlParsed.searchObject.v) {
        urlApp = '/hussarAppFrame/?v=1&appId=' + val.appId + '#/form';
      }
      window.open(urlApp, '_self');
    },
    clickAppList(val) {
      let urlApp = '/hussarAppFrame/?appId=' + val.id + '#/form';
      const urlParsed = urlParse(location.href);
      if (urlParsed.searchObject.appId === val.id && !urlParsed.searchObject.v) {
        urlApp = '/hussarAppFrame/?v=1&appId=' + val.id + '#/form';
      }
      window.open(urlApp, '_self');
    },
    openLogin() {
      /**
       * 正式环境需要跳转统一门户地址 扩展跳转的首页地址
       */
      if (this.customUrl) {
        window.open(this.customUrl, '_self');
        return;
      }
      const urlIndex = window.location.origin + '/#/index';
      window.open(urlIndex, '_self');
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
    this.importDeps(); // 引入组件
  }
};
</script>
<style lang="scss" scoped>
.app-drawer {
  height: 100%;
  :deep(.el-drawer) {
    border-radius: 0px 8px 8px 0px;
    box-shadow: -8px 0px 16px 0px rgb(18 29 106 / 20%);
    .el-drawer__header {
      position: absolute;
      right: 24px;
      padding: 20px 0 0;

      &:hover {
        color: var(--c-themeColor);
      }
    }
  }
}
:deep(.el-drawer__body) {
  overflow: hidden;
  height: 100vh;
}
.drawer-height {
  padding: 20px 0px;
  height: 100%;
  .drawer-title-box {
    width: 200px;
    height: 30px;
    background: #f0faff;
    border-radius: 15px;
    line-height: 30px;
    cursor: pointer;
    margin: 0 24px;
    text-align: center;
    color: var(--c-themeColor);
    justify-content: center;
    .icon-home {
      width: 14px;
      height: 14px;
      padding-right: 8px;
      fill: currentColor;
      color: var(--c-themeColor);
      box-sizing: content-box;
    }

    .title-content {
      font-weight: 400;
      font-size: 14px;
      color: var(--c-themeColor);
      margin-left: 0;
    }
  }
  .search-box {
    padding-top: 28px;
    margin: 0 24px;
    .search-label {
      padding-bottom: 8px;
      font-weight: 500;
      font-size: 14px;
      color: #262626;
    }
    ::v-deep .el-input {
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
    margin-top: 8px;
    height: calc(100% - 130px);
    overflow: hidden;
    .options {
      list-style-type: none;
      .group-label {
        font-weight: 400;
        font-size: 14px;
        padding: 8px 24px;
        color: #262626;
      }

      .group-options {
        padding: 0 24px;
        height: 48px;
        display: flex;
        align-items: center;
        cursor: pointer;

        &:hover {
          background: #E6F7FF;
        }

        &:focus {
          background: #E6F7FF;
        }

        .svg-div {
          width: 32px;
          height: 32px;
          margin-right: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;

          ::v-deep figure.app-icon {
            margin: 0 !important;
            min-width: 32px !important;
          }
        }
        .deactivate {
          font-size: 12px;
          color: #fff;
          background-color: #ff4d4f;
          border: 1px solid #fff;
          border-radius: 9px;
          height: 18px;
          line-height: 18px;
          padding: 0 8px;
          flex: 0 0 36px;
          margin-left: 2px;
          box-sizing: content-box;
        }

        .overflow-ellipsis {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-weight: 400;
          font-size: 14px;
          color: #262626;
        }
      }
    }
    .empty-box {
      font-weight: 400;
      font-size: 14px;
      color: #66717a;
      text-align: center;
      line-height: 48px;
    }
  }
}
</style>
