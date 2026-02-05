<template>
  <ul class="n-top-tab">
    <li
      v-for="tab in tabs"
      :key="tab.value"
      :class="['n-top-tab-item', { active: active === tab.value }]"
      @click="() => onTabChange(tab)"
    >
      {{ tab.label }}
    </li>
  </ul>
</template>
<script setup>
import { KEY_DESIGN_TYPE } from '@hussar/app-core-share';
import { getQueryString } from '../../utils/index';
import { useRouter } from 'vue-router/composables';
import { computed } from 'vue';

const props = defineProps({
  active: {
    type: String,
    default: 'FormDesigner',
  },
  formType: {
    type: String,
    default: '0',
  },
});
// const emit = defineEmits(['tabChange']);
const queryObject = getQueryString();
const designType = queryObject?.designType;
const router = useRouter();
const type = computed(() => {
  return KEY_DESIGN_TYPE.FREE;
});
const tabs = computed(() => {
  return [
    {
      label: '表单设计',
      value: designType === type.value ? 'FreeLayoutFormDesigner' : 'FormDesigner',
    },
    props.formType === '1'
      ? {
        label: '流程设计',
        value: 'WorkflowDesigner',
      }
      : null,
    {
      label: '列表设计',
      value: 'ViewDesigner',
    },
    {
      label: '高级功能',
      value: 'FormSetting',
    },
  ].filter((o) => o);
});

const onTabChange = (tab) => {
  if (tab.value !== props.active) {
    router.push({ name: tab.value });
  }
};
</script>
