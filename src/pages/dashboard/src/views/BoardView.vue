<template>
  <div class="app-main">
    <chart-view
      :state="state"
      :editChartConfig="editChartConfig"
      v-if="isChartEditing"
      @back="toggleEditEchart"
    ></chart-view>
    <app-layout>
      <app-top-nav slot="header">
        <app-back-button
          slot="left"
          :state="state"
          @emitName="editName"
          @emitIcon="editIcon"
          :edit="false"
          @click="onBack"
        ></app-back-button>
        <app-top-tab
          slot="center"
          :active="activeTabName"
          @clickFn="getTabName"
        ></app-top-tab>
        <b-top-button
          type="save"
          slot="right"
          @click="onSave"
        ></b-top-button>
        <b-top-button
          type="preview"
          slot="right"
          @click="onPreview"
        ></b-top-button>
        <b-top-button
          slot="right"
          type="interview"
          @click="onInterview"
        ></b-top-button>
        <!--      <b-fullscreen-button-->
        <!--        ref="fullscreenBtnRef"-->
        <!--        slot="right"-->
        <!--      ></b-fullscreen-button>-->
      </app-top-nav>
      <h-board-designer
        :appId="appId"
        :state="state"
        :panelId="panelId"
        :publicConfig="publicConfig"
        :refreshConfig="refreshConfig"
        ref="boardRef"
        v-show="activeTabName === 'design'"
        @editEchart="toggleEditEchart"
        @editName="editName($event, 'init')"
        @submitPublicConfig="changePublicConfig"
        @submitRefreshConfig="changeRefreshConfig"
      ></h-board-designer>
      <publish
        ref="publishRef"
        v-if="activeTabName === 'publish'"
        :appId="appId"
        :panelId="panelId"
        :publicConfig="publicConfig"
      ></publish>
      <refresh
        ref="refreshRef"
        v-if="activeTabName === 'expand'"
        :refreshConfig="refreshConfig"
      ></refresh>
      <board-preview
        v-model="previewVisible"
        :board="previweBroadData"
        @close="onClose"
      />
    </app-layout>
  </div>
</template>
<script setup>
import { computed, reactive, ref, onMounted, onBeforeUnmount } from 'vue';
import { HBoardDesigner } from '@hussar/board-designer';
import AppLayout from '../layouts/AppLayout.vue';
import AppTopNav from '../layouts/AppTopNav.vue';
import AppTopTab from '../components/AppTopTab.vue';
import AppBackButton from '../layouts/AppBackButton.vue';
import BTopButton from '../components/BTopButton.vue';
import Publish from '../components/Publish.vue';
import Refresh from '../components/Refresh.vue';
import { urlParse } from '@hussar/toolbox';
import { debounce, cloneDeep } from 'lodash';
import { registerKeyFn, unRegisterKeyFn, disableShortcuts, enableShortcuts } from '@hussar/app-core-share';
import { BoardPreview } from '../components/preview/index';
import ChartView from './ChartView.vue';

const isChartEditing = ref(false);
const editChartConfig = ref({});

const boardRef = ref();
const refreshRef = ref();
const publishRef = ref();
const previewVisible = ref();
const previweBroadData = ref({});
const fullscreenBtnRef = ref();

const urlParsed = urlParse(location.href);
const appId = computed(() => {
  return urlParsed.searchObject.appId;
});
const panelId = computed(() => {
  return urlParsed.searchObject.formId;
});
const editName = (name, type) => {
  if (type === 'init') {
    state.name = name;
    document.title = `数据看板设计器 - ${name}`;
  } else {
    boardRef.value.updateBoardInfo({ name, icon: state.icon }).then(() => {
      state.name = name;
      document.title = `数据看板设计器 - ${name}`;
    });
  }
};
const editIcon = (icon) => {
  boardRef.value.updateBoardInfo({ name: state.name, icon }).then(() => {
    state.icon = icon;
  });
};
const toggleEditEchart = ({ chartConfig, boardState, isBack }) => {
  if (chartConfig) {
    editChartConfig.value = cloneDeep(chartConfig);
  }
  if (boardState) {
    state.dashboardInfo = cloneDeep(boardState);
  }
  if (isBack && chartConfig) {
    boardRef.value.updateWidget(chartConfig);
  }
  isChartEditing.value = !isChartEditing.value;
};

const debouncedSave = debounce((saveType) => {
  boardRef.value
    .save(saveType)
    .then(() => {
      // 保存成功
      if (saveType) {
        if (activeTabName.value === 'expand') {
          refreshRef.value.saveSuccess();
        } else if (activeTabName.value === 'publish') {
          publishRef.value.saveSuccess();
        }
      }
    })
    .catch(() => {
      // 保存失败
    });
}, 1000);

const onSave = () => {
  let saveType = '';
  // 保存前更新配置
  if (activeTabName.value === 'expand') {
    saveType = activeTabName.value;
    const config = refreshRef.value.getConfig();
    changeRefreshConfig(config);
    boardRef.value.updateRefreshConfig(config);
  } else if (activeTabName.value === 'publish') {
    saveType = activeTabName.value;
    const config = publishRef.value.getConfig();
    changePublicConfig(config);
    boardRef.value.updatePublicConfig(config);
  }
  debouncedSave(saveType);
};

const onPreview = () => {
  disableShortcuts();
  previweBroadData.value = { ...boardRef.value.getBoardData(), mode: '' };
  previewVisible.value = true;
};

//访问
const onInterview = () => {
  window.open(`${location.origin}/hussarAppFrame/?appId=${appId.value}#/dashboard/${panelId.value}`);
};

const onClose = () => {
  enableShortcuts();
  previewVisible.value = false;
};

// 点击返回
const onBack = () => {
  onLeaveUtils()
    .then(() => {
      location.replace(`/console/index.html#/appForm?tablePageTitle=应用设计&appId=${appId.value}`);
    })
    .catch(() => {
      // 取消返回
    });
};

const activeTabName = ref('design');

const onLeaveUtils = () => {
  return new Promise((resolve, reject) => {
    if (activeTabName.value === 'design') {
      if (boardRef.value.onLeave) {
        boardRef.value
          .onLeave()
          .then(() => {
            return resolve();
          })
          .catch(() => {
            return reject();
          });
      } else {
        return resolve();
      }
    } else if (activeTabName.value === 'expand') {
      // 扩展功能—自动刷新
      if (refreshRef.value.onLeave) {
        // 先校验是否修改过
        refreshRef.value
          .onLeave()
          .then((res) => {
            // 是否保存
            if (res?.type === 'save') {
              changeRefreshConfig(res.data);
              boardRef.value.updateRefreshConfig(res.data);
              boardRef.value
                .save(activeTabName.value)
                .then(() => {
                  // 保存成功
                  return resolve();
                })
                .catch(() => {
                  // 保存失败
                  return reject();
                });
            } else {
              // 不需要保存，直接resolve
              return resolve();
            }
          })
          .catch(() => {
            // 取消切换tab页
            return reject();
          });
      } else {
        return resolve();
      }
    } else if (activeTabName.value === 'publish') {
      // 数据看板发布
      if (publishRef.value.onLeave) {
        // 先校验是否修改过
        publishRef.value
          .onLeave()
          .then((res) => {
            // 是否保存
            if (res?.type === 'save') {
              changePublicConfig(res.data);
              boardRef.value.updatePublicConfig(res.data);
              boardRef.value
                .save(activeTabName.value)
                .then(() => {
                  // 保存成功
                  return resolve();
                })
                .catch(() => {
                  // 保存失败
                  return reject();
                });
            } else {
              // 不需要保存，直接resolve
              return resolve();
            }
          })
          .catch(() => {
            // 取消切换tab页
            return reject();
          });
      } else {
        return resolve();
      }
    } else {
      return resolve();
    }
  });
};

const getTabName = (val) => {
  onLeaveUtils()
    .then(() => {
      activeTabName.value = val;
    })
    .catch(() => {
      // 取消切换
    });
};

const state = reactive({
  name: '数据看板',
  icon: '',
  dashboardInfo: {},
});

const publicConfig = ref({});
const refreshConfig = ref({});
const changePublicConfig = (val) => {
  publicConfig.value = val;
};
const changeRefreshConfig = (val) => {
  refreshConfig.value = val;
};
onMounted(() => {
  enableShortcuts();
  registerKeyFn('ctrl-s', onSave);
  registerKeyFn('ctrl-p', onPreview);
  registerKeyFn('shift-g', onInterview);
  registerKeyFn('shift-f', () => {
    fullscreenBtnRef.value?.onClick();
  });
});

onBeforeUnmount(() => {
  unRegisterKeyFn('ctrl-s');
  unRegisterKeyFn('ctrl-p');
  unRegisterKeyFn('shift-f');
  unRegisterKeyFn('shift-g');
});
</script>
