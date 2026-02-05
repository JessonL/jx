<template>
  <div>
    <button @click="onClick" class="select-btn" type="primary" size="small">
      点击选择方案
    </button>
    <div class="select-product">已选方案：{{ model }}</div>
  </div>
</template>
<script setup>
import { computed, inject } from "vue";
import productSelectDialog from "./components/productSelectDialog.js";
// 注入当前组件（此时的当前组件就是当前表单）
const currentWidget = inject("currentWidget");
// 注入历史记录生成方法
const usePropertyLog = inject("usePropertyLog");
// 注入历史栈
const { produce } = inject("historyStack");
const { propertyLog } = usePropertyLog();

const model = computed({
  set(val) {
    // 只有在produce修改属性才会记录在历史栈中，才支持通过撤销回退进行历史栈操作
    produce((form) => {
      // 设置表单设自定义属性的值，extText字段名可以自定义
      form.props.extText = val;
    }, propertyLog("修改表单扩展属性"));
  },
  get() {
    // 回显表单自定义属性的值
    return currentWidget.value.props.extText;
  },
});
const onSelect = (val) => {
  model.value = val;
};
const onClick = () => {
  productSelectDialog().show({ submitFn: onSelect, product: model.value });
};
</script>
<style lang="scss">
.select-btn {
  width: 100%;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 2px;
  background: #348fe0;
  color: #fff;
  font-weight: 400;
  cursor: pointer;
  &:hover {
    background: #2e81ca;
  }
}
.select-product {
  margin-top: 10px;
  font-weight: bold;
}
</style>
