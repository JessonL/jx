<template>
  <el-dialog
    title="选择方案"
    v-dragDialog
    custom-class="jxd-n-el-dialog middle-dialog jxd-new-el-dialog-style"
    :append-to-body="true"
    :visible.sync="isShow"
    :before-close="onClose"
    :close-on-click-modal="false"
  >
    <ul class="product-list">
      <li :class="{'product-item-selected': item === productSelected}" v-for="item in productList" :key="item" @click="() => onSelect(item)">
        {{ item }}
      </li>
    </ul>
    <div slot="footer" class="dialog-footer">
      <el-button class="jxd-dialog-cancel cancel" @click="closeDialog">
        取消
      </el-button>
      <el-button type="primary" @click="saveValue"> 确定 </el-button>
    </div>
  </el-dialog>
</template>
<script setup>
import { ref } from "vue";
const props = defineProps({
  product: {
    type: String,
    default: ''
  },
  closeFn: {
    type: Function,
    default: () => {},
  },
  submitFn: {
    type: Function,
    default: () => {},
  },
});

const isShow = ref(true);
const productSelected = ref(props.product);

const productList = ["方案一", "方案二", "方案三"];

const onClose = () => {
  isShow.value = false;
  if (props.closeFn) {
    props.closeFn();
  }
};

const closeDialog = () => {
  isShow.value = false;
  if (props.closeFn) {
    props.closeFn();
  }
};

const onSelect = (val) => {
  productSelected.value = val;
};

const saveValue = () => {
  isShow.value = false;
  if (props.closeFn) {
    props.closeFn();
  }
  if (props.submitFn) {
    props.submitFn(productSelected.value); // 回调选择的结果
  }
};
</script>
<style lang="scss">
@import "./ProductSelectDialog.scss";
</style>
