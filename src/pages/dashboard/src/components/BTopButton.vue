<template>
  <div
    ref="bTopBtn"
    class="b-top-button"
    @click="onClick"
  >
    <h-icon
      :original="true"
      class="b-top-button__icon"
      :data="svgIcon"
    ></h-icon>
    <span class="b-top-button__name">
      {{ buttonName }}
    </span>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import { HIcon } from '@hussar/icon-dashboard';
import { getCtrlKey } from '@hussar/app-core-share';
import { useTippy } from '@hussar/components/lib/components/tippy';

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'save',
  },
});

const emit = defineEmits(['click']);

const bTopBtn = ref(null);

const svgMap = {
  save: require('@hussar/icon-dashboard/data/axe-basic-save.json'),
  preview: require('@hussar/icon-dashboard/data/axe-preview.json'),
  fullscreen: require('@hussar/icon-dashboard/data/axe-full-screen.json'),
  exitFullscreen: require('@hussar/icon-dashboard/data/axe-basic-exit-full-screen.json'),
  interview: require('@hussar/icon-dashboard/data/axe-interview.json'),
};

const buttonNameMap = {
  save: '保存',
  preview: '预览',
  fullscreen: '全屏',
  exitFullscreen: '全屏',
  interview: '访问页面',
};

const svgIcon = computed(() => {
  return svgMap[props.type];
});

const buttonName = computed(() => {
  return buttonNameMap[props.type];
});

const ctrlKey = getCtrlKey();
const buttonNameShortcutMap = {
  save: `${ctrlKey} + S`,
  preview: `${ctrlKey} + P`,
  fullscreen: 'Shift + F',
  exitFullscreen: 'Esc',
  interview: 'Shift + G',
};

const tippyContent = computed(() => {
  return buttonNameShortcutMap[props.type];
});

useTippy(bTopBtn, {
  content: tippyContent,
});

const onClick = function () {
  emit('click');
};
</script>
<style lang="scss">
@import './BTopButton.scss';
</style>
