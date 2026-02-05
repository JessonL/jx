<script>
import { defineComponent, ref } from 'vue';
import { HIcon } from '@hussar/icon-common';
export default defineComponent({
  name: 'SelectCreateGroup',
  props: {
    completeFn: {
      type: Function,
      default: () => {},
    },
    placeholder: {
      type: String,
      default: '请输入',
    },
    buttonText: {
      type: String,
      default: '新增',
    },
  },
  components: {
    HIcon,
  },
  setup(props) {
    const modelValue = ref('');

    const visible = ref(false);

    const confirm = () => {
      if (!modelValue.value.trim()) {
        window.$message({
          type: 'warning',
          message: '分组名称不能为空',
          customClass: 'jxd-el-message',
        });
        return;
      }
      props.completeFn(modelValue.value);
      reset();
    };

    const reset = () => {
      visible.value = false;
      modelValue.value = '';
    };

    const createGroup = () => {
      visible.value = !visible.value;
    };

    /**
     * 清空值
     */
    const clearValue = () => {
      modelValue.value = '';
    };

    return {
      modelValue,
      visible,
      confirm,
      createGroup,
      clearValue,
      reset,
    };
  },
});
</script>
<template>
  <div class="select-create-group">
    <div
      class="select-create-group-button"
      v-if="!visible"
      @click="createGroup"
    >
      {{ buttonText }}
    </div>
    <div
      class="select-create-group-content"
      v-else
    >
      <el-input
        @keyup.enter.native="confirm"
        class="select-create-group-input"
        v-model="modelValue"
        :placeholder="placeholder"
      >
        <template #suffix>
          <h-icon
            @click="clearValue"
            v-if="modelValue"
            :width="12"
            :height="12"
            :data="require('@hussar/icon-common/data/cuohao.json')"
          ></h-icon>
        </template>
      </el-input>
      <div class="select-create-group-confirm-content">
        <el-button
          class="select-create-group-confirm-content-btn"
          type="primary"
          @click="confirm"
        >
          确定
        </el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.select-create-group {
  padding: 8px;
  border-top: 1px solid #eaeaea;
  &-button {
    padding: 4px 8px;
    color: var(--c-themeColor);
    font-size: 12px;
    line-height: 16px;
    cursor: pointer;
  }

  &-content {
    display: flex;
  }

  &-input {
    flex: 1;
    height: 24px;
    .el-input__inner {
      height: 24px;
      padding: 0 8px;
      padding-right: 22px;
      font-size: 12px;
      border-radius: 2px;
    }
    .el-input__suffix-inner {
      display: flex;
      align-items: center;
      height: 100%;

      .h-icon {
        cursor: pointer;
      }
    }
  }

  &-confirm-content {
    margin-left: 8px;
    &-btn {
      height: 24px;
      padding: 4px 8px;
      font-size: 12px;
      border-radius: 2px;

      .el-button {
      }
    }
  }
}
</style>
