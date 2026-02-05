<template>
  <div
    ref="nTopBtn"
    class="n-top-button"
    @click="onClick"
  >
    <h-icon
      :width="26"
      :height="26"
      :color="svgIconColor"
      class="n-top-button__icon"
      :data="svgIcon"
    ></h-icon>
    <span class="n-top-button__name">
      {{ buttonName }}
    </span>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import { useTippy } from '@hussar/components';
import { getCtrlKey } from '@hussar/app-core-share';
import { HIcon } from '@hussar/icon-common';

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

const nTopBtn = ref(null);

const svgMap = {
  save: require('@hussar/icon-common/data/axe-basic-save.json'),
  preview: require('@hussar/icon-common/data/axe-preview.json'),
  interview: require('@hussar/icon-common/data/axe-interview.json'),
  // fullscreen: 'axe-full-screen',
  // exitFullscreen: 'axe-basic-exit-full-screen',
};

const buttonNameMap = {
  save: '保存',
  preview: '预览',
  interview: '访问页面',
  // fullscreen: '全屏',
  // exitFullscreen: '全屏',
};
const svgIconColor = computed(() => {
  return props.type === 'save' ? '#4e8dda' : '#68bf9a';
});
const svgIcon = computed(() => svgMap[props.type]);

const buttonName = computed(() => {
  return buttonNameMap[props.type];
});

const ctrlKey = getCtrlKey();
const buttonNameShortcutMap = {
  save: `${ctrlKey} + S`,
  preview: `${ctrlKey} + P`,
  interview: 'Shift + G',
  // fullscreen: 'Shift + F',
  // exitFullscreen: 'Esc',
};

const tippyContent = computed(() => {
  return buttonNameShortcutMap[props.type];
});

useTippy(nTopBtn, {
  content: tippyContent,
});

const onClick = function () {
  emit('click');
};
</script>
<style lang="scss">
@import './NTopButton.scss';
</style>
