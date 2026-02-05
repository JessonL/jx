<template>
  <n-top-button
    :type="buttonType"
    @click="onClick"
  ></n-top-button>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import NTopButton from './NTopButton.vue';

const fullscreen = (element) => {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.mozRequestFullScreen) {
    element.mozRequestFullScreen();
  } else if (element.msRequestFullscreen) {
    element.msRequestFullscreen();
  } else if (element.webkitRequestFullscreen) {
    element.webkitRequestFullScreen();
  }
};

const exitFullscreen = (element) => {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  } else if (document.mozCancelFullScreen) {
    document.mozCancelFullScreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
};

const buttonType = ref('fullscreen');

const onClick = () => {
  if (!document.fullscreenElement) {
    fullscreen(document.documentElement);
    buttonType.value = 'exitFullscreen';
  } else {
    exitFullscreen();
    buttonType.value = 'fullscreen';
  }
};
const onFullscreenChange = () => {
  if (!document.fullscreenElement) {
    buttonType.value = 'fullscreen';
  } else {
    buttonType.value = 'exitFullscreen';
  }
};
onMounted(() => {
  document.addEventListener('fullscreenchange', onFullscreenChange);
});
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange);
});
defineExpose({
  onClick,
});
</script>
