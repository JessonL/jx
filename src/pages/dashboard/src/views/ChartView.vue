<template>
  <app-layout class="chart-design-layout">
    <app-top-nav slot="header">
      <app-back-button
        :state="echartState"
        @emitName="emitName"
        @click="onBack"
        slot="left"
      ></app-back-button>
      <b-top-button
        type="save"
        slot="right"
        @click="onSave"
      ></b-top-button>
      <!--      <b-fullscreen-button slot="right"></b-fullscreen-button>-->
    </app-top-nav>
    <h-chart-designer
      ref="chartDesigner"
      :entry-id="entryId"
      :chart-widget="curEditChart"
      :state="echartState"
      :dashboardInfo="state.dashboardInfo"
    ></h-chart-designer>
  </app-layout>
</template>
<script setup>
import { HChartDesigner } from '@hussar/chart-designer';
import AppLayout from '../layouts/AppLayout.vue';
import AppTopNav from '../layouts/AppTopNav.vue';
import AppBackButton from '../layouts/AppBackButton.vue';
import BTopButton from '../components/BTopButton.vue';
import BFullscreenButton from '../components/BFullscreenButton.vue';
import { reactive, ref, onMounted, onBeforeUnmount } from 'vue';
import { registerKeyFn, unRegisterKeyFn } from '@hussar/app-core-share';
import { debounce } from 'lodash';
import { Message } from 'element-ui';

const emit = defineEmits(['back']);

const props = defineProps({
  editChartConfig: {
    type: Object,
    default: () => ({}),
  },
  state: {
    type: Object,
    default: () => ({}),
  },
});

const entryId = ref(props.editChartConfig.entryId);
const curEditChart = reactive(props.editChartConfig);

const chartDesigner = ref(null);
const fullscreenBtnRef = ref();

const echartState = reactive({
  name: '未命名',
});

const debouncedSave = debounce(() => {
  chartDesigner.value.save().then((res) => {
    Message({
      message: '保存成功',
      type: 'success',
      customClass: 'jxd-el-message',
    });
  });
}, 1000);

function onSave() {
  debouncedSave();
}
const emitName = (val) => {
  echartState.name = val;
};
const onBack = () => {
  if (chartDesigner.value.onLeave) {
    chartDesigner.value
      .onLeave()
      .then((res) => {
        if (res) {
          emit('back', { chartConfig: res, isBack: true });
        } else {
          emit('back', { chartConfig: null, isBack: true });
        }
      })
      .catch(() => {
        emit('back');
      });
  }
};

// onBeforeRouteLeave((to, from, next) => {
//   // 未保存需要提示用户保存，保存之后才可以离开
//   if (chartDesigner.value.onLeave) {
//     chartDesigner.value
//       .onLeave()
//       .then(() => {
//         next();
//       })
//       .catch(() => {
//         next(false);
//       });
//   } else {
//     next();
//   }
// });

onMounted(() => {
  registerKeyFn('ctrl-s', onSave);
  registerKeyFn('shift-f', () => {
    fullscreenBtnRef.value?.onClick();
  });
});

onBeforeUnmount(() => {
  unRegisterKeyFn('ctrl-s');
  unRegisterKeyFn('shift-f');
});
</script>
