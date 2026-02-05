<template>
  <div
    class="b-back-button"
    v-tippy
  >
    <span
      class="b-back-button__icon"
      @click="onClick"
    >
      <i></i>
    </span>
    <icon-select
      v-if="!edit && boardIcon"
      :options.sync="boardIcon"
      class="svg-input"
      :selectColor="false"
    ></icon-select>
    <div
      v-if="edit"
      class="b-title-edit"
      data-tippy-content="重命名"
      :class="{ 'has-border': edit }"
    >
      <div class="b-title-edit__input">
        <input
          ref="inputRef"
          v-model="state.name"
          :maxlength="32"
          @focus="onFocus"
          @blur="onBlur"
        />
      </div>
      <span
        class="b-title-edit__text"
        :style="{ visibility: visible ? 'visible' : 'hidden' }"
      >
        {{ state.name }}
      </span>
    </div>
    <div
      v-else
      class="b-title-edit"
      :class="{ 'has-border': !edit }"
    >
      <div class="b-title-edit__input">
        <input
          ref="inputRef"
          v-model="state.name"
          :maxlength="32"
          @focus="onFocus"
          @blur="onBlur"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { TippyDirective } from '@hussar/components/lib/components/tippy/index';
import { ref, computed } from 'vue';
import iconSelect from './NIconSelect/iconSelect.vue';

const vTippy = TippyDirective;

const props = defineProps({
  name: {
    type: String,
    default: '未命名',
  },
  state: {
    type: Object,
    default: () => ({}),
  },
  edit: {
    type: Boolean,
    default: true,
  },
});

const boardIcon = computed({
  get: () => {
    return {
      icon: props.state.icon || 'caidan-tubiao3',
      color: '#F07A75',
      type: '1',
    };
  },
  set: (value) => {
    emit('emitIcon', value.icon);
  },
});

const inputRef = ref(null);
const visible = ref(true);
const emit = defineEmits(['click', 'emitName', 'emitIcon']);
const onClick = () => {
  emit('click');
};
const onFocus = () => {
  inputRef.value && inputRef.value.select();
  visible.value = false;
};

const onBlur = () => {
  props.state.name = props.state.name.replace(/[\\ \/=]/g, "");//不允许输入/\斜杠
  emit('emitName', props.state.name);
  visible.value = true;
};
</script>
<style lang="scss">
.b-back-button {
  height: 100%;
  align-items: center;
  display: inline-flex;
  cursor: pointer;
  max-width: 350px;
  font-size: 16px;
  &__icon {
    height: 100%;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-left: 24px;
    &:active {
      opacity: 0.7;
    }
    > i {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-bottom: 2px solid #999;
      border-left: 2px solid #999;
      transform: rotate(45deg);
      transform-origin: center;
      margin-right: 5px;
    }
    > i:hover {
      border-color: #348fe0;
    }
  }
  &__icon-file {
    width: auto !important;
    height: 23px !important;
    margin-right: 5px;
  }
  .b-title-readonly {
    flex: 1;
    cursor: default;
    display: inline-block;
    height: 24px;
    overflow: hidden;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
    line-height: 24px;
    font-size: 16px;
    color: #1d2129;
    padding-left: 5px;
    &:active {
      opacity: 0.7;
    }
  }
  .b-title-edit {
    flex: 1;
    cursor: default;
    display: inline-block;
    height: 25px;
    overflow: hidden;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: text;
    &__input {
      border: none;
      border-bottom: 1px dashed #b5b8be;
      border-radius: 0;
      -webkit-box-shadow: none;
      box-shadow: none;
      display: inline-block;
      height: 25px;
      outline: 0;
      position: absolute;
      width: 100%;
      box-sizing: border-box;
      > input {
        border: none;
        color: #141e31;
        font-size: 16px;
        font-family: PingFangSC-Regular;
        overflow: hidden;
        padding: 0;
        text-overflow: ellipsis;
        white-space: nowrap;
        outline: none;
        height: 24px;
        width: 100%;
      }
    }
    &__text {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      visibility: hidden;
      background: #fff;
      border-bottom: 1px dashed #b5b8be;
      border-radius: 0;
      -webkit-box-shadow: none;
      box-shadow: none;
      display: inline-block;
      height: 25px;
      line-height: 30px;
      min-width: 10px;
      outline: 0;
    }
  }
  .b-title-edit.has-border {
    position: unset;
    height: 32px;
    width: 216px;
    .b-title-edit__input {
      width: 216px;
      border: none;
      height: 32px;
      > input {
        border-radius: 4px;
        border: 1px solid #dcdfe6;
        padding: 0 8px;
        height: 32px;
        line-height: 32px;

        &:hover {
          border-color: #c0c4cc;
        }
        &:focus {
          border-color: #348fe0;
        }
      }
    }
  }
}
</style>
<style lang="scss" scoped>
.b-back-button {
  .icon-select-container {
    margin-right: 4px;

    ::v-deep .icon-select-reference {
      width: 24px;
      height: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      border: none;
      background-color: #fff;

      .reference-icon {
        position: unset;
      }

      &:hover {
        background-color: #348fe01a;

        .reference-icon {
          opacity: 1;
        }
        .mask {
          display: none;
        }
      }

      .h-icon {
        width: 20px !important;
        height: 20px !important;
        background-color: transparent !important;
        path {
          fill: var(--n-form-type-color);
        }
      }
    }
  }
}
</style>
