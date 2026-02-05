<template>
  <el-drawer
    :custom-class="getCustomClass"
    :class="['jxdn-el-dialog__wrapper', dialogClass]"
    :title="title"
    :visible.sync="isShow"
    :before-close="onClose"
    :close-on-click-modal="closeOnClickModal"
    :append-to-body="appendToBody"
    :size="width"
    :withHeader="withHeader"
    :wrapperClosable="closeOnClickModal"
  >
    <component v-if="component" :is="component" v-bind="bindProps"></component>
  </el-drawer>
</template>
<script>
import { computed, defineComponent, ref, onMounted } from "vue";

export default defineComponent({
  name: "JXDBaseDrawer",
  props: {
    closeOnClickModal: {
      type: Boolean,
      default: false,
    },
    appendToBody: {
      type: Boolean,
      default: true,
    },
    withHeader: {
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
      type: String | Number,
      default: "50%",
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
  },
  setup(props) {
    const isShow = ref(false);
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
        props.closeFn();
      }
    };
    const bindProps = computed(() => {
      return Object.assign({}, props.componentProps, {
        closeFn: () => {
          props.closeFn && props.closeFn();
        },
        completeFn: (res) => {
          props.completeFn && props.completeFn(res);
        },
      });
    });
    onMounted(() => {
      isShow.value = true;
    })
    return {
      isShow,
      getCustomClass,
      bindProps,
      onClose,
    };
  },
});
</script>
<style lang="scss" scoped>
::v-deep.jxdn-el-dialog__wrapper .jxdn-el-dialog.large-dialog {
  max-height: unset;
}
::v-deep.jxdn-el-dialog__wrapper .jxdn-el-dialog {
  border-radius: 8px 0 0 8px;
}
</style>
