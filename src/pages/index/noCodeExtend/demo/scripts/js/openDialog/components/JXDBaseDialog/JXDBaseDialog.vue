<template>
  <el-dialog
    :custom-class="getCustomClass"
    :class="['jxdn-app-el-dialog__wrapper', dialogClass]"
    :title="title"
    :visible.sync="isShow"
    :before-close="onClose"
    :close-on-click-modal="closeOnClickModal"
    :append-to-body="appendToBody"
    :width="width"
    :showClose="showClose"
  >
    <component v-if="component" :is="component" v-bind="bindProps"></component>
  </el-dialog>
</template>
<script>
import { computed, defineComponent, ref } from "vue";
import { CLOSE_ACTION } from "./index";

export default defineComponent({
  name: "JXDBaseDialog",
  props: {
    closeOnClickModal: {
      type: Boolean,
      default: false,
    },
    appendToBody: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      default: "弹窗",
    },
    size: {
      type: String,
      default: "middle",
    },
    width: {
      type: String,
      default: "50%",
    },
    showClose: {
      type: Boolean,
      default: false,
    },
    dialogClass: {
      type: String,
      default: "",
    },
    dialogCustomClass: {
      type: String,
      default: "",
    },
    component: {
      type: [String, Object],
      default: null,
    },
    componentProps: {
      type: Object,
      default: () => ({}),
    },
    closeFn: {
      type: Function,
      default: () => {},
    },
    completeFn: {
      type: Function,
      default: () => {},
    },
    isFooter: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const isShow = ref(true);
    const getCustomClass = computed(() => {
      let curClass = "jxdn-el-dialog";
      if (props.dialogCustomClass) {
        curClass = `${curClass} ${props.dialogCustomClass}`;
      }
      if (props.size) {
        if (props.size === "small") {
          curClass = `${curClass} small-dialog`;
        } else if (props.size === "large") {
          curClass = `${curClass} large-dialog`;
        } else {
          curClass = `${curClass} middle-dialog`;
        }
      }
      return curClass;
    });
    const onClose = () => {
      if (props.closeFn) {
        props.closeFn(CLOSE_ACTION.CLOSE);
      }
    };
    const onConfirm = () => {
      //   if (props.completeFn) {
      //   props.completeFn();
      // }
    };
    const bindProps = computed(() => {
      return Object.assign({}, props.componentProps, {
        closeFn: (action) => {
          props.closeFn && props.closeFn(action);
        },
        completeFn: (res) => {
          props.completeFn && props.completeFn(res);
        },
      });
    });

    return {
      isShow,
      getCustomClass,
      bindProps,
      onClose,
      onConfirm,
    };
  },
});
</script>
<style lang="scss">
.jxdn-app-el-dialog__wrapper {
  .el-dialog__body {
    padding: 0;
  }
}
</style>
