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
import { computed, defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'JXDBaseDialog',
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
      default: '弹窗',
    },
    size: {
      type: String,
      default: 'middle',
    },
    width: {
      type: String,
      default: '50%',
    },
    showClose: {
      type: Boolean,
      default: true,
    },
    dialogClass: {
      type: String,
      default: '',
    },
    dialogCustomClass: {
      type: String,
      default: '',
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
      let curClass = 'jxdn-el-dialog';
      if (props.dialogCustomClass) {
        curClass = `${curClass} ${props.dialogCustomClass}`;
      }
      if (props.size) {
        if (props.size === 'small') {
          curClass = `${curClass} small-dialog`;
        } else if (props.size === 'large') {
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
.jxdn-app-el-dialog__wrapper {
  .el-dialog__body {
    padding: 0;
  }
  .el-dialog__headerbtn {
    top: 16px;
  }
}
.el-dialog__wrapper {
  display: flex;
  align-items: center;
  .el-dialog {
    bottom: 0;
    margin: auto !important;
    .el-dialog__footer {
      padding: 12px 24px 24px;
      .dialog-footer {
        .cancel,
        .confirm {
          width: 80px;
          height: 32px;
          padding: 8px 0;
          border-radius: 2px;
        }
        .cancel {
          color: #2794f8;
          background: #ffffff;
          border: 1px solid #2794f8;
          &:hover {
            background-color: #e9f4fe;
            border: 1px solid #2794f8;
          }
        }
        .confirm {
          color: #fff;
          background: #2794f8;
          &:hover {
            color: #ffffff;
            background: #52a9f9;
            border-color: #52a9f9;
          }
        }
      }
    }
  }
}
</style>
