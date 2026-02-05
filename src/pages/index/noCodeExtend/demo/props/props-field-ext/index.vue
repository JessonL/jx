<template>
  <div>
    <n-attr-select
      v-model="model"
      :options="{
        options: options,
      }"
    ></n-attr-select>
    <div v-if="isShow" class="clearable-setting">
      <n-attr-switch v-model="clearable"></n-attr-switch>
      <span>可清空</span>
    </div>
  </div>
</template>
<script setup>
import { computed, inject } from "vue";
// 引入根据路径获取组件的方法
import { findWithPath } from "@hussar/app-core-share";
// 注入当前组件
const currentWidget = inject("currentWidget");
// 注入当前选择的组件，包含{ name, path }
const selectedWidget = inject("selectedWidget");
// 注入历史记录生成方法
const usePropertyLog = inject("usePropertyLog");
// 注入历史栈
const { produce } = inject("historyStack");
const { propertyLog } = usePropertyLog();

const options = [
  {
    value: "tag1",
    label: "方案一",
  },
  {
    value: "tag2",
    label: "方案二",
  },
  {
    value: "tag3",
    label: "方案三",
  },
];

const model = computed({
  set(val) {
    // 设置属性值需要在produce里设置才能生效，才支持在历史栈的撤销回退操作
    produce((form) => {
      // 在表单中通过路径查找当前组件
      const findWidget = findWithPath(form.widgets, selectedWidget.path);
      // 在当前组件设置扩展属性的值，extText字段名可以自定义
      findWidget.props.extText = val;
    }, propertyLog("修改字段扩展属性"));
  },
  get() {
    // 回显当前字段的自定义属性
    return currentWidget.value.props.extText;
  },
});

const isShow = computed(() => {
  return currentWidget.value.props?.extname === 'jxd.ncdp.ext.widget.timerange';
});

const clearable = computed({
  set(val) {
    // 设置属性值需要在produce里设置才能生效，才支持在历史栈的撤销回退操作
    produce((form) => {
      // 在表单中通过路径查找当前组件
      const findWidget = findWithPath(form.widgets, selectedWidget.path);
      // 在当前组件设置扩展属性的值
      findWidget.props.isClearable = val;
    }, propertyLog("修改时间区间是否可清空"));
  },
  get() {
    // 回显当前字段的自定义属性
    return currentWidget.value.props.isClearable;
  },
});
</script>
<style lang="css" scoped>
.clearable-setting {
  margin-top: 10px;
  .el-switch {
    margin-right: 5px;
  }
}
</style>