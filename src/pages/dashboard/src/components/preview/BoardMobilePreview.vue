<template>
  <div class="n-draw-preview-iframe-content">
    <div
      v-loading="loading"
      class="n-draw-preview-iframe-content-border"
    >
      <iframe
        class="n-draw-preview-iframe"
        ref="iframeRef"
        frameborder="0"
        key="h5"
        @load="onload"
        :src="previewUrl"
      ></iframe>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, computed } from 'vue';
import { caching } from 'hussar-base';

const props = defineProps({
  board: {
    type: Object,
    default: () => ({}),
  },
});
const loading = ref(true);

const iframeRef = ref();

const onload = () => {
  if (iframeRef.value) {
    iframeRef.value.contentWindow.postMessage(
      {
        type: 'boardPreview',
        data: {
          config: { responsive: true },
          layout: props.board.components,
          board: props.board,
        },
      },
      '*'
    );
    setTimeout(() => {
      nextTick(() => {
        loading.value = false;
      });
    }, 500);
  }
};

const previewUrl = computed(() => {
  const tcode = caching.local.get('tcode') || '';
  return `${location.origin}/hussarApp/?tcode=${tcode}#/board-preview-mobile`;
});
</script>

<style lang="scss">
@import './BoardMobilePreview.scss';
</style>
