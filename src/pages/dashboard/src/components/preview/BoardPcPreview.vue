<template>
  <h-board-grid-renderer
    :layout.sync="layout"
    :board="curBoard"
    :config="{ responsive: false }"
    key="pc"
  />
</template>

<script setup>
import Vue, { ref } from 'vue';
import { cloneDeep } from 'lodash';
import { HBoardGridRenderer } from '@hussar/board-renderer';
const props = defineProps({
  board: {
    type: Object,
    default: () => ({}),
  },
});

const layout = ref(cloneDeep(props.board.components));
const curBoard = ref(cloneDeep(props.board));
curBoard.value.components = layout;
</script>
