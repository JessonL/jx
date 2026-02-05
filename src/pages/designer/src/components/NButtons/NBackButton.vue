<template>
  <div class="n-back-button">
    <span
      class="n-back-button__icon"
      @click="$emit('click')"
    >
      <i></i>
    </span>
    <!-- <svg-icon
      :icon-class="formInfo.icon"
      :style="{ color: formInfo.iconColor || '#0d8eff' }"
    /> -->
    <svg
      v-if="showFormIcon"
      class="n-back-button__form-icon"
      aria-hidden="true"
      :style="{ color: formInfo.formType === '0' ? '#0d8eff' : '#ffa01b' }"
    >
      <use :xlink:href="'#' + formInfo.icon"></use>
    </svg>
    <!-- 可编辑文字 -->
    <div
      v-if="editable"
      class="n-title-edit"
      :class="{ 'n-title-edit-i18n': isUseI18n }"
    >
      <div
        class="n-title-edit__input"
        :class="{ active: !visible }"
      >
        <j-i18n
          v-if="isUseI18n"
          :i18n-key="i18nTitle"
          :zh-text="title"
          :use-i18n="useI18n"
          style="width: 100%"
          @add="onI18nAdd"
          @delete="onI18nDelete"
          @change="onI18nChange"
        >
          <el-input
            ref="textInputRef"
            v-model="text"
            :maxlength="maxlength"
            @focus="onFocus"
            @blur="onBlur"
            @keyup.13="handleSaveText"
          >
            <template #suffix>
              <j-i18n-icon :i18n-key="i18nTitle" />
            </template>
          </el-input>
        </j-i18n>
        <input
          v-else
          ref="textInputRef"
          v-model="text"
          :maxlength="maxlength"
          @focus="onFocus"
          @blur="onBlur"
          @keyup.13="handleSaveText"
        />
      </div>
      <span
        class="n-title-edit__text"
        :style="{ visibility: visible ? 'visible' : 'hidden' }"
      >
        {{ text }}
      </span>
    </div>
    <!-- 只读文字 -->
    <span
      v-else
      class="n-back-button__text"
      :title="name"
    >
      {{ name }}
    </span>
  </div>
</template>
<script setup>
import { computed, ref, watch, nextTick, reactive } from 'vue';
import { JI18nIcon, JI18n } from '@hussar/components';
import { useI18n } from '@hussar/app-core-share';
import { safeJsonStringify, safeParseJson } from '@hussar/toolbox';
const props = defineProps({
  formInfo: {
    type: Object,
    default: () => {},
  },
  // 是否显示表单类型图标
  showFormIcon: {
    type: Boolean,
    default: true,
  },
  // 文字是否可编辑
  editable: {
    type: Boolean,
    default: false,
  },
  // 文字最大长度
  maxlength: {
    type: Number,
    default: 100,
  },
  isUseI18n: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['update', 'save']);
const visible = ref(true);
const onFocus = () => {
  console.log('focus');
  visible.value = false;
};

const onBlur = (e) => {
  visible.value = true;
  handleSaveText(e);
};
const textInputRef = ref(null);
const name = computed(() => {
  return props.formInfo.title;
});
const i18nValue = computed(() => {
  return props.formInfo.i18nKeys;
});
watch(
  () => i18nValue.value,
  (newVal) => {
    const { name } = safeParseJson(i18nValue.value, {});
    i18nKeys.name = name;
  }
);
const text = ref(name.value);
watch(
  () => name.value,
  (newVal) => {
    text.value = newVal;
  }
);
// 保存文本
const handleSaveText = (e) => {
  const newName = e.target.value.trim();
  if (!newName) {
    window.$message({
      type: 'error',
      message: '请输入名称！',
      customClass: 'jxd-el-message',
    });
    text.value = name.value;
    return;
  }
  text.value = newName;
  emit('update', text.value);
};
const onI18nAdd = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.name = langKey;
  if (langText) {
    text.value = langText['zh-CN'];
  }
  emit('save', { name: text.value, i18n: safeJsonStringify(i18nKeys) });
};
const onI18nDelete = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.name = langKey;
  emit('save', { name: text.value, i18n: safeJsonStringify(i18nKeys) });
};
const onI18nChange = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.name = langKey;
  if (langText) {
    text.value = langText['zh-CN'];
  }
  emit('save', { name: text.value, i18n: safeJsonStringify(i18nKeys) });
};
const i18nKeys = reactive({ name: '' });
const i18nTitle = computed(() => i18nKeys.name);
const title = computed(() => text.value);
</script>
<style lang="scss">
.n-back-button {
  max-width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  padding-left: 24px;
  cursor: pointer;
  &__icon {
    height: 100%;
    width: 30px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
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
  }
  &__form-icon {
    width: 20px;
    height: 20px;
    flex: 0 0 20px;
    fill: currentColor;
  }
  &__text {
    padding-left: 5px;
    font-size: 16px;
    color: var(--n-titleColor);
    max-width: 150px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    &--editable {
      cursor: text;
      padding-left: 0;
      &:hover {
        border-bottom: 1px dashed #b5b8be;
      }
    }
  }
  .n-title-edit {
    display: inline-block;
    position: relative;
    height: 22px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: default;
    &__input {
      display: inline-block;
      position: absolute;
      width: 100%;
      height: 22px;
      border: none;
      outline: none;
      border-bottom: 1px dashed #b5b8be;
      border-radius: 0;
      box-shadow: none;
      > input {
        height: 100%;
        width: 100%;
        vertical-align: top;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--n-titleColor);
        font-size: 16px;
        font-family: unset;
        padding: 0;
        outline: none;
        border: none;
      }
      &.active {
        border-bottom: 1px solid #348fe0;
      }
    }
    &__text {
      visibility: hidden;
      background: #fff;
      display: inline-block;
      height: 22px;
      line-height: 27px;
      font-size: 16px;
      min-width: 10px;
      max-width: 350px;
      outline: 0;
      border-bottom: 1px dashed #b5b8be;
      border-radius: 0;
      box-shadow: none;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  .n-title-edit-i18n {
    height: 32px;
    width: 216px;
    .el-input__suffix {
      top: 0;
      right: 8px;
    }
    .el-input__inner {
      height: 32px;
      line-height: 32px;
    }
    &__input {
      height: 32px;
    }
  }
}
</style>
