<template>
  <div class="tags-view-container">
    <scroll-pane ref="scrollPane" id="paneTag" class="tags-view-wrapper" @scroll="handleScroll">
      <draggable
        v-model="visitedViews"
        animation="300"
        @end="onEnd"
        filter=".forbid"
        :move="onMove"
      >
        <template v-for="(tag, i) in visitedViews">
          <router-link
            v-if="!tag.meta.affix && tag.meta.title !== 'staffInfo'"
            ref="tag"
            :key="getFullPath(tag)"
            :class="isRouterActive(tag)?setActive(i):''"
            :to="getTagTo(tag)"
            custom
            v-slot="{ navigate, isActive, isExactActive }"
            class="tags-view-item"
            @click.middle.native="closeSelectedTag(tag)"
            @contextmenu.prevent.native="openMenu(tag,$event)"
          >
            <div
              @click="navigate"
              :class="{ 'router-link-active': isActive, 'router-link-exact-active': isExactActive }"
            >
              <span v-if="tag.query.tablePageTitle" ref="title" class="tag-title">{{
                checkName1(tag)
              }}</span>
              <span v-else ref="title" class="tag-title">{{ checkName(tag.title) }}</span>
              <div class="close-con">
                <span class="el-icon-close" @click.prevent.stop="closeSelectedTag(tag)" />
              </div>
              <!-- <span class="el-icon-close" @click.prevent.stop="closeSelectedTag(tag)" /> -->
            </div>
          </router-link>
          <router-link
            v-else
            ref="tag"
            :key="tag.fullPath"
            :class="isRouterActive(tag)?setActive(i):''"
            :to="getTagToAffix(tag)"

            custom
            v-slot="{ navigate, isActive, isExactActive }"
            class="tags-index-item"
            id="tag-item"
            @click.middle.native="closeSelectedTag(tag)"
            @contextmenu.prevent.native="openMenu(tag,$event)"
          >
            <div
              @click="navigate"
              :class="{ 'router-link-active': isActive, 'router-link-exact-active': isExactActive }"
            >
              <span ref="title" class="tag-title forbid">
                <!--              <i class="font_family icon-hussar_home" style="font-size: 14px;position: relative;top: 1px;" />-->
                <img src="../../../../../../assets/img/workstation-icon.png" width="10px" height="10px" alt="" style="top: 1px;position: relative">
                {{ hussar_t({ key: 'menu.workbench', fallbackStr: '工作台' }) }}
              </span>
              <div class="close-con">
              </div>
            </div>
          </router-link>
        </template>
      </draggable>
    </scroll-pane>
    <div class="more-page">
      <el-dropdown trigger="click">
        <i class="el-icon-caret-bottom" style="cursor: pointer" />
        <el-dropdown-menu slot="dropdown" class="tag-dropdown-box">
          <div class="tag-list">
            <template v-for="(tag,index) in visitedViews">
              <el-dropdown-item :key="index">
                <router-link
                  v-if="!tag.meta.affix"
                  :key="tag.fullPath"
                  :to="getTagTo(tag)"
                  custom
                  v-slot="{ navigate, isActive, isExactActive }"
                >
                  <div
                    @click="navigate"
                    :class="{ 'router-link-active': isActive, 'router-link-exact-active': isExactActive }"
                  >
                    <span v-if="tag.query.tablePageTitle" class="tag-title" :title="tag.query.tablePageTitle">{{ hussar_t({ key: `menu.${tag.query.tablePageTitle}`, fallbackStr: tag.query.tablePageTitle }) }}</span>
                    <span v-else class="tag-title" :title="checkName(tag.title)">{{ checkName(tag.title) }}</span>
                  </div>
                </router-link>
                <router-link
                  v-else
                  :key="tag.fullPath"
                  :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
                  custom
                  v-slot="{ navigate, isActive, isExactActive }"
                >
                  <div
                    @click="navigate"
                    :class="{ 'router-link-active': isActive, 'router-link-exact-active': isExactActive }"
                  >
                    <span class="tag-title" :title="hussar_t({ key: 'menu.homePage', fallbackStr: '首页' })">{{ hussar_t({ key: 'menu.homePage', fallbackStr: '首页' }) }}</span>
                  </div>
                </router-link>
              </el-dropdown-item>
            </template>
          </div>
        </el-dropdown-menu>
      </el-dropdown>

    </div>
    <ul v-show="visible" :style="{left:left+'px',top:top+'px'}" class="contextmenu">
      <li @click="refreshSelectedTag(selectedTag)">
        {{ hussar_t({ key: 'tagsView.refresh', fallbackStr: '刷新' }) }}
      </li>
      <li v-if="!(selectedTag.meta&&selectedTag.meta.affix)" @click="closeSelectedTag(selectedTag)">
        {{ hussar_t({ key: 'tagsView.close', fallbackStr: '关闭' }) }}
      </li>
      <li v-if="!selectedTag.lastTag" @click="closeRightTags(selectedTag)">
        {{ hussar_t({ key: 'tagsView.closeRight', fallbackStr: '关闭右侧' }) }}
      </li>
      <li @click="closeOthersTags(selectedTag)">
        {{ hussar_t({ key: 'tagsView.closeOthers', fallbackStr: '关闭其他' }) }}
      </li>
      <li @click="closeAllTags(selectedTag)">
        {{ hussar_t({ key: 'tagsView.closeAll', fallbackStr: '关闭所有' }) }}
      </li>
    </ul>
  </div>
</template>

<script>
import * as _ from 'lodash';
import ScrollPane from './ScrollPane';
import path from 'path';
import { caching, encrypto, isObjectsEqual, getDeryptRoute } from 'hussar-base';
import { UtilsIndex } from 'hussar-utils';
import draggable from 'vuedraggable';
import * as HussarRouter from '@/utils/HussarRouter';
import { emitRefreshSelectTag } from '@/qiankun/main/tabCacheHelper';
import { isMainApp, isSingleApp } from '@/qiankun/helper';
import { isMicroAppPath } from '@/qiankun/config/microApps';
import { hussar_t } from '@hussar/plugin-i18n';
export default {
  components: {
    ScrollPane,
    draggable
  },
  data() {
    return {
      visible: false,
      top: 0,
      left: 0,
      selectedTag: {},
      affixTags: [],
      cacheTag: [],
      currentTag: {}
    };
  },
  computed: {
    meta() {
      if (this.$store.state.navigation.navigationMeta.title === undefined) {
        return {
          title: this.hussar_t({ key: 'pageIndex.welcomeUse', fallbackStr: '欢迎使用' }),
          icon: ''
        };
      }
      return this.$store.state.navigation.navigationMeta;
    },
    tagsViewActive() {
      return this.$store.state.tagsView.active;
    },
    visitedViews: {
      set(val) {
        this.$store.dispatch('tagsView/changeVisitedViews', val);
      },
      get() {
        return this.$store.state.tagsView.visitedViews;
      }
    },
    routes() {
      return this.$store.state.permission.routers;
    }
  },
  watch: {
    $route(to) {
      if (to.query.tablePageTitle) {
        this.$route.query.tablePageTitle = to.query.tablePageTitle;
      }
      // eslint-disable-next-line no-empty
      this.addTags();
      this.$nextTick(() => {
        this.moveToCurrentTag();
      });
    },
    visible(value) {
      if (value) {
        document.body.addEventListener('click', this.closeMenu);
      } else {
        document.body.removeEventListener('click', this.closeMenu);
      }
    },
    '$store.state.tagsView.visitedViews': {
      handler(newValue, oldValue) {
        if (newValue) {
          // eslint-disable-next-line array-callback-return
          this.visitedViews.map((item, index) => {
            // 用来判断最后一个页签，给页签是否显示 关闭右侧 按钮标识
            if (this.visitedViews.length === (index + 1)) {
              item.lastTag = true;
            } else {
              item.lastTag = false;
            }
          });
        }
      },
      deep: true,
      immediate: true
    },
    // 监听vuex中侧边栏折叠状态
    '$store.state.app.sidebar.opened': {
      handler() {
        this.$nextTick(() => {
          this.moveToCurrentTag();
        });
      },
      deep: true
    }
  },
  mounted() {
    this.initTags();
    this.addTags();
  },
  methods: {
    // 滚动条滚动时，关闭页签右键生成的弹窗
    handleScroll() {
      this.closeMenu();
    },
    getFullPath(router) {
      if (router.query && router.query.systemParams) {
        return HussarRouter.getFullPath(router, true);
      }
      return router.fullPath;
    },
    // 拖拽过程中触发的事件
    onMove(e) {
      this.$refs.scrollPane.moveDraggable(e);
      if (e.relatedContext.element.meta.affix) return false;
      return true;
    },
    // 拖拽结束事件
    onEnd() {
      this.moveToCurrentTag();
    },
    getTagQuery(query) {
      const _query = this._getTagQuery(query);
      const queryObj = this.encryptQuery(_query);
      return queryObj;
    },
    _getTagQuery(query) {
      const queryCopy = _.cloneDeep(query);
      if (queryCopy && queryCopy.systemParams) {
        const systemParams = JSON.parse(queryCopy.systemParams);
        systemParams.isClick = true;
        systemParams.refresh = 0;
        // if (!queryCopy.tabName) {
        //   queryCopy.tabName = systemParams.tabName;
        // }
        queryCopy.systemParams = JSON.stringify(systemParams);
      }
      return queryCopy;
    },
    encryptQuery(query) {
      if (window.encryptUrlQuery) {
        const q = encrypto(query);
        const obj = { q };
        return obj;
      } else {
        return query;
      }
    },
    getTagTo(tag) {
      return { path: tag.path, query: this.getTagQuery(tag.query), fullPath: tag.fullPath };
    },
    getTagToAffix(tag) {
      return { path: tag.path, query: tag.query, fullPath: tag.fullPath };
    },
    setActive(i) {
      this.$store.state.tagsView.active = i;
      return 'active';
    },
    checkName(name) {
      if (name === 'null' || name === 'no-name') {
        return this.hussar_t({ key: 'menu.未命名', fallbackStr: '未命名' });
      } else {
        return hussar_t({ key: `menu.${name}`, fallbackStr: name });
      }
    },
    checkName1(tag) {
      if (tag.query.tablePageTitle === 'null' || name === 'no-name') {
        return this.hussar_t({ key: 'menu.未命名', fallbackStr: '未命名' });
      } else {
        const routers = this.$store.state.permission.routers;
        const isShowRouter = routers.filter(item => item.hidden === false);
        const target = this.findFirstTestNodeInTreeArray(isShowRouter, tag.path);
        if (target) {
          return hussar_t({ key: `menu.${target.meta.title}`, fallbackStr: target.meta.title });
        } else {
          return hussar_t({ key: `menu.${tag.query.tablePageTitle}`, fallbackStr: tag.query.tablePageTitle });
        }
      }
    },
    // 匹配指定path的项
    findFirstTestNodeInTreeArray(trees, targetPath) {
      // 遍历每棵树
      for (const tree of trees) {
        // 使用堆栈模拟深度优先搜索
        const stack = [tree];
        while (stack.length > 0) {
          const node = stack.pop();
          // 检查当前节点的title是否匹配
          if (node.path === targetPath) {
            return node; // 找到匹配项，立即返回
          }
          // 如果有子节点，将子节点添加到堆栈中
          if (node.children && node.children.length > 0) {
            stack.push(...node.children); // 添加所有子节点到堆栈
          }
        }
      }
      // 如果没有找到匹配的节点，则返回null
      return null;
    },
    isRouterActive(r) {
      const thisRoute = getDeryptRoute(this.$route, this);
      const route = getDeryptRoute(r, this);

      const { meta } = this.$route;
      const tag = this.cacheTag;
      if (meta.hideTag === undefined) {
        if (caching.session.get(window.appMultiple)) {
          // console.log(thisRoute.query && thisRoute.query.systemParams);
          if (thisRoute.query && thisRoute.query.systemParams) {
            if (HussarRouter.getFullPath(route, true) === HussarRouter.getFullPath(thisRoute, true)) {
              return true;
            }
          }
          const curRouter = UtilsIndex.getQueryObject();
          if (curRouter.query && curRouter.query.tabName) { // 当前route中有tabName，根据tabName判断
            if (route.query && route.query.tabName) {
              // console.log(route.query.tabName === this.$route.query.tabName, UtilsIndex.getQueryObject());
              return route.query.tabName === curRouter.query?.tabName;
            }
            return false;
          }
          if (route.query && route.query.tabName) {
            return false;
          }
          if (thisRoute.query && thisRoute.query.refresh) {
            const curQuery = _.cloneDeep(thisRoute.query);
            delete curQuery.refresh;
            return route.path === thisRoute.path && isObjectsEqual(route.query, curQuery);
          }
          return route.fullPath === thisRoute.fullPath;
        } else {
          return route.path === thisRoute.path;
        }
      } else {
        if (route.path === tag.path) {
          this.currentTag = route;
          return true;
        } else {
          return false;
        }
        // return route.path === tag.path
      }
    },
    filterAffixTags(routes, basePath = '/') {
      let tags = [];
      if (routes) {
        routes.forEach(route => {
          if (route.meta && route.meta.affix) {
            const tagPath = path.resolve(basePath, route.path);
            tags.push({
              fullPath: tagPath,
              path: tagPath,
              name: route.name,
              meta: { ...route.meta }
            });
          }
          if (route.children) {
            const tempTags = this.filterAffixTags(route.children, route.path);
            if (tempTags.length >= 1) {
              tags = [...tags, ...tempTags];
            }
          }
        });
      }
      return tags;
    },
    initTags() {
      const affixTags = this.affixTags = this.filterAffixTags(this.routes);
      for (const tag of affixTags) {
        // Must have tag name
        if (tag.name && tag.meta.hideTag === undefined) {
          this.$store.dispatch('tagsView/addVisitedView', tag);
        }
      }
    },
    addTags() {
      const {
        name,
        meta
      } = this.$route;
      if (name !== 'Dashboard' && name && meta.hideTag === undefined) {
        const appOpenType = caching.session.get(window.appOpenType);
        if (appOpenType === 0) {
          if (this.$store.state.tagsView.visitedViews[1]) {
            this.$store.dispatch('tagsView/delView', this.$store.state.tagsView.visitedViews[1]);
          }
        }
        const route = getDeryptRoute(this.$route, this);
        this.$store.dispatch('tagsView/addVisitedView', route);
        this.cacheTag = this.$route;
      }
      return false;
    },
    moveToCurrentTag() {
      const tags = this.$refs.tag;
      this.$nextTick(() => {
        for (const tag of tags) {
          if (caching.session.get(window.appMultiple)) { // 如果开启多页签
            if (this.$route.query && this.$route.query.tabName) { // 有tabName时，根据tabName判断
              if (tag.to.query && tag.to.query.tabName && tag.to.query.tabName === this.$route.query.tabName) {
                this.$refs.scrollPane.moveToTarget(tag); // 滚动到当前页签
                break;
              }
            } else if (this.$route.query && this.$route.query.refresh) { // 没有tabName时，有fresh时要先过滤掉，再根据fullPath判断
              const curQuery = _.cloneDeep(this.$route.query);
              delete curQuery.refresh;
              if (tag.to.path === this.$route.path && isObjectsEqual(tag.to.query, curQuery)) {
                this.$refs.scrollPane.moveToTarget(tag); // 滚动到当前页签
                break;
              }
            } else {
              if (tag.to.path === this.$route.path) {
                this.$refs.scrollPane.moveToTarget(tag);
                break;
              }
            }
          } else {
            if (tag.to.path === this.$route.path) {
              this.$refs.scrollPane.moveToTarget(tag);
              // when query is different then update
              if (tag.to.fullPath !== this.$route.fullPath) {
                this.$store.dispatch('tagsView/updateVisitedView', this.$route);
              }
              break;
            }
          }
        }
      });
    },
    // 刷新选中tag
    refreshSelectedTag(view) {
      this.$store.dispatch('tagsView/delCachedView', {
        view,
        freshAll: false
      }).then(() => {
        // 如果是首页，或者全路径一致
        if (view.name === 'Dashboard' || HussarRouter.getFullPath(view, true) === HussarRouter.getFullPath(this.$route, true)) {
          this.$nextTick(async () => {
            const { fullPath } = view;
            let systemParams = {};
            if (this.$route.query && this.$route.query.systemParams) {
              systemParams = JSON.parse(this.$route.query.systemParams);
              systemParams.openType = 1;
            } else {
              systemParams = { openType: 1 };
            }
            // 如果是独立应用
            if (isSingleApp()) {
              this.$router.replace({
                path: '/redirect' + fullPath,
                // query: {
                //   systemParams: JSON.stringify(systemParams)
                // }
              });
            } else if (isMainApp()) {
              // 如果是主应用
              // 如果刷新的是子应用的页面，则发通知让子应用去刷新
              const isMicroApp = isMicroAppPath(this.$route.path);
              if (isMicroApp) {
                emitRefreshSelectTag({
                  curPath: fullPath
                });
              } else {
                this.$router.replace({
                  path: '/redirect' + fullPath,
                  query: {
                    systemParams: JSON.stringify(systemParams)
                  }
                });
              }
            }
          });
        }
      });
    },
    async closeSelectedTag(route) {
      const view = getDeryptRoute(route, this);
      await this.$store.dispatch('DelReturnPath', { tabName: HussarRouter.getTabName(view) });
      await this.$store.dispatch('tagsView/delView', view).then(({ visitedViews }) => {
        if (this.isRouterActive(view)) {
          this.toTargetView(visitedViews);
        } else {
          this.moveToCurrentTag();
        }
      });
    },
    closeOthersTags(selectedTag) {
      this.$router.push({
        path: selectedTag.path,
        query: this.getTagQuery(selectedTag.query)
      });
      this.$store.dispatch('tagsView/delOthersViews', this.selectedTag).then(() => {
        this.moveToCurrentTag();
      });
    },
    // 关闭右侧
    async closeRightTags(selectedTag) {
      this.closecloseRightClick = true;
      if (this.$store.state.tagsView.visitedViews.indexOf(selectedTag) <= this.tagsViewActive) {
        this.$router.push({
          path: selectedTag.path,
          query: this.getTagQuery(selectedTag.query)
        });
      }
      await this.$store.dispatch('tagsView/delRightViews', this.selectedTag);
      await this.moveToCurrentTag();
    },
    // 关闭所有
    closeAllTags(view) {
      this.$store.dispatch('tagsView/delAllViews').then(({ visitedViews }) => {
        if (this.$route.path === view.path && this.affixTags.some(tag => tag.path === view.path)) {
          return;
        }
        this.toLastView(visitedViews);
      });
    },
    toLastView(visitedViews) {
      const latestView = visitedViews.slice(-1)[0];
      if (latestView) {
        if (latestView.query && latestView.query.systemParams) {
          latestView.query = this.getTagQuery(latestView.query);
          this.$router.push({
            path: latestView.path,
            query: latestView.query
          });
          return;
        }
        this.$router.push(latestView.fullPath);
      } else {
        // You can set another route
      }
    },
    toTargetView: function (visitedViews) {
      let targetView;
      if (this.tagsViewActive === 1 && visitedViews.length !== 1) {
        targetView = visitedViews[1];
      } else {
        targetView = visitedViews.slice(this.tagsViewActive - 1, this.tagsViewActive)[0];
      }
      if (targetView) {
        if (targetView.query && targetView.query.systemParams) {
          const query = this.getTagQuery(targetView.query);
          this.$router.push({
            path: targetView.path,
            query
          });
          return;
        }
        this.$router.push(targetView.fullPath);
      } else {
        // You can set another route
      }
    },
    openMenu(tag, e) {
      const menuMinWidth = 105;
      const offsetLeft = this.$el.getBoundingClientRect().left; // container margin left
      const offsetTop = this.$el.getBoundingClientRect().top; // container margin top
      const offsetWidth = this.$el.offsetWidth; // container width
      const maxLeft = offsetWidth - menuMinWidth; // left boundary
      const left = e.clientX - offsetLeft + 15; // 15: margin right

      if (left > maxLeft) {
        this.left = maxLeft;
      } else {
        this.left = left;
      }

      this.top = e.clientY - offsetTop;
      this.visible = true;
      this.selectedTag = tag;
    },
    closeMenu() {
      this.visible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
@import '~@/styles/mixin.scss';
.close-con {
  height: 12px;
  width: 100%;
  line-height: 32px;
  border-right: 1px solid #D9D9D9;
  position: absolute;
  top: 10px;
}
.more-page {
  padding-right: 10px;
  @include background(color8);
  color: #969696;
  width: 24px;
  height: 27px;
  position: absolute;
  right: 0;
  top: 5px;

  :deep(.el-dropdown) {
    color: #969696;
  }
}

.tags-view-container {
  height: 32px;
  position: relative;
  margin: 0 !important;
  @include background(color8);
  border-top: 0;
  box-sizing: border-box;
  background-color: #F1F2F3;
  box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);

  // overflow: hidden; 直接影响滚动条的使用
  .tags-view-wrapper {
    white-space: normal;
    position: relative;
    overflow: hidden;
    width: calc(100% - 24px);
    height: 32px;

    .tags-index-item, .tags-view-item {
      position: relative;
      border-top-width: 0;
      border-bottom: 0;
      font-size: 12px;
      float: left;
      box-sizing: border-box;
      height: 32px;
      line-height: 32px;
      /*padding: 0 23px;*/
      color: #595959;
      cursor: pointer;
      white-space: nowrap;
      user-select: none;

      .el-icon-close:hover {
        background-color: #C2C7CC;
        color: #FFFFFF;
      }

      &:hover {
        background-color: #FAFAFA;
        border-radius: 6px 6px 0 0;
        .el-icon-close {
          visibility: visible;
        }
      }

      &.active {
        height: 32px;
        border-radius: 6px 6px 0 0;
        .close-con{
          border-right: 1px solid transparent;
        }
        .tag-title {
          border-right: 0;
        }

        &:before {
          position: absolute;
          bottom: 0;
          width: 7px;
          height: 7px;
          line-height: 7px;
          z-index: 2;
          content: '';
          background-image: radial-gradient(200px at 7px 0px, transparent 7px, #FFFFFF 7px);
          left: -7px;
          transform: rotateY(180deg);
        }

        &:after {
          position: absolute;
          bottom: 0;
          width: 7px;
          height: 7px;
          line-height: 7px;
          z-index: 2;
          content: '';
          background-image: radial-gradient(200px at 7px 0px, transparent 7px, #FFFFFF 7px);
          right: -7px;
        }

      }

      .tag-title {
        float: left;
        line-height: 32px;
        height: 32px;
        padding: 0 36px 0 12px;
        min-width: 99px;
        max-width: 150px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 400;
      }

    }

    .tags-index-item:first-child {
      border-left: 0;
      border-right: 0;
    }

    .tags-index-item.router-link-active {
      background-color: #ffff;
      height: 32px;

      .tag-title {
        border-right: 0;
      }

    }

    .tags-index-item .tag-title {
      padding: 0 23px;
    }

    .tags-view-item {
      min-width: 99px;
      max-width: 150px;
      // border-right: 1px solid #E8E8E8;
      transition: padding 0.05s linear;

      &.active {
        background-color: #FFFFFF;
        transition: padding 0.05s linear;

      }

    }

  }

  .contextmenu {
    margin: 0;
    background: #fff;
    // element弹窗等z-index为2000起，尽量低于这个数字 ，注意react子应用的antd z-index为1000起步
    z-index: 970;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, .3);

    li {
      margin: 0;
      font-size: 12px;
      color: #324558;
      line-height: 24px;
      padding: 0 15px;
      cursor: pointer;

      &:hover {
        background: #F5F7FA;
      }

    }

  }

  .svg-icon {
    width: 1em;
    height: 1em;
    margin-top: -4px;
    fill: #3269FF;
    position: absolute;
    right: 24px;
  }

}
</style>

<style lang="scss">
@import '~@/styles/mixin.scss';

.tags-view-wrapper {

  &.scroll-container {

    // overflow: hidden; 直接影响滚动条的使用
    .el-scrollbar__wrap {
      overflow: hidden;
      position: relative;
      width: 100%;

      .el-scrollbar__view {
        width: max-content;
      }

      .tags-view-item {

        .el-icon-close {
          visibility: visible;
          position: absolute;
          color: #C2C7CC;
          right: 5px;
          // top: 10px;
          font-size: 12px;
          border-radius: 50%;
          text-align: center;
          transform-origin: 100% 50%;
        }

      }

    }

  }

}

.tag-dropdown-box {
  margin-top: 0 !important;
  padding: 8px 0;
  width: 160px;

  .el-dropdown-menu__item {
    font-size: 12px;
    color: #4A4C66;
    line-height: 32px;

    > div {
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
    }

  }

  .router-link-active {
    color: var(--c-themeColor);
  }

  .el-dropdown-menu__item:not(.is-disabled):hover {
    background: #F3F3F3;
    color: #4A4C66;
  }

  .popper__arrow, .popper__arrow::after {
    display: none;
  }

  .tag-dropdown-arrow {
    height: 16px;
    line-height: 16px;
    text-align: center;
    cursor: pointer;

    i {
      font-size: 16px;
      color: #969696;
    }

  }

  .tag-list {
    max-height: calc(100vh - 145px);
    overflow-y: hidden;

    &:hover {
      /*兼容火狐*/
      overflow-y: auto;
      overflow-y: overlay;
    }

  }

}
</style>
