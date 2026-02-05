<template>
  <el-drawer
    title="我是标题"
    direction="btt"
    :append-to-body="true"
    :size="size"
    :visible.sync="visible"
    :withHeader="false"
    :wrapperClosable="false"
  >
    <div class="h-board-preview">
      <div class="h-board-preview-header">
        <span class="h-board-preview-title">{{ board.entryName }}（预览）</span>
        <div class="h-board-preview-header-tabs">
          <el-tabs
            v-model="currentMode"
            type="card"
            @tab-click="(tab) => changeMode(tab.name)"
          >
            <el-tab-pane :name="previewMode.PC">
              <span
                slot="label"
                class="label-style2"
              >
                <h-icon :data="require('@hussar/icon-dashboard/data/icon-web.json')" />
                <span class="mar-lt-5">PC端</span>
              </span>
            </el-tab-pane>
            <el-tab-pane :name="previewMode.MOBILE">
              <span
                slot="label"
                class="label-style2"
              >
                <h-icon :data="require('@hussar/icon-dashboard/data/icon-mobile.json')" />
                <span class="mar-lt-5">移动端</span>
              </span>
            </el-tab-pane>
          </el-tabs>
        </div>
        <span class="h-board-preview-right">
          <h-icon
            class="close"
            @click="onClose"
            :data="require('@hussar/icon-common/data/cuohao.json')"
          />
        </span>
      </div>
      <div class="h-board-preview-body">
        <div
          class="h-board-preview-body-pc"
          v-if="currentMode === previewMode.PC"
        >
          <board-pc-preview
            v-if="visible"
            :board="board"
          />
        </div>
        <div
          class="h-board-preview-body-mobile"
          v-if="currentMode === previewMode.MOBILE"
        >
          <board-mobile-preview
            v-if="visible"
            :board="board"
          />
        </div>
      </div>
    </div>
  </el-drawer>
</template>
<script setup>
import { computed, ref, watch } from 'vue';
import { HIcon } from '@hussar/icon-dashboard';
import BoardPcPreview from './BoardPcPreview.vue';
import BoardMobilePreview from './BoardMobilePreview.vue';

const size = ref('95%');
const props = defineProps({
  board: {
    type: Object,
    default: () => ({}),
  },
  value: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['input:value', 'close']);

const visible = computed({
  get() {
    return props.value;
  },
  set(val) {
    emit('input:value', val);
  },
});
watch(visible, (val) => {
  // 预览时关闭所有组件的编辑态
  if (val && props.board.components) {
    props.board.components.forEach((component) => {
      if (component.isEdit) {
        component.isEdit = false;
      }
    });
  }
});

const previewMode = {
  PC: 'pc',
  MOBILE: 'mobile',
};
const currentMode = ref(previewMode.PC);

const onClose = () => {
  emit('close');
};

const changeMode = (mode) => {
  currentMode.value = mode;
};
</script>
<style lang="scss">
@import './BoardPreview.scss';
</style>
