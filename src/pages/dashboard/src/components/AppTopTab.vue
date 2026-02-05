<template>
  <ul class="custom-tab">
    <li
      v-for="tab in tabs"
      :key="tab.value"
      :class="['custom-tab-item', { active: active === tab.value }]"
      @click="() => handleClick(tab)"
    >
      {{ tab.label }}
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  active: {
    type: String,
    default: 'design',
  },
});

const emits = defineEmits(['clickFn']);

const tabs = ref([
  {
    label: '数据看板设计',
    value: 'design',
  },
  {
    label: '高级功能',
    value: 'expand',
  },
  {
    label: '数据看板发布',
    value: 'publish',
  },
]);

const handleClick = function (tab) {
  emits('clickFn', tab.value);
};
</script>

<style scoped lang="scss">
.custom-tab {
  --n-header-height: 56px;
  height: var(--n-header-height);
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  font-size: 16px;
  color: #1d2129;
  font-weight: 400;
  justify-content: center;
  &-item {
    padding: 0;
    height: var(--n-header-height);
    text-align: center;
    line-height: var(--n-header-height);
    position: relative;
    margin: 0 28px;
    cursor: pointer;
    transition: display 0.15s ease-in;

    &::after {
      content: '';
      width: 100%;
      height: 3px;
      display: none;
      background-color: var(--n-themeColor);
      position: absolute;
      bottom: 0;
    }

    &:hover {
      color: #1d2129;
    }

    &.active {
      color: var(--n-themeColor);
      font-weight: 600;
      &::after {
        display: block;
      }
    }
  }
}
</style>
