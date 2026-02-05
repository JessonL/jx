<template>
  <div class="n-back-button n-back-button-form-name">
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
    <!-- <svg
      @click="switchIcon"
      v-if="showFormIcon"
      class="n-back-button__form-icon"
      aria-hidden="true"
      :style="{ color: formInfo.formType === '0' ? '#0d8eff' : '#ffa01b' }"
    >
      <use :xlink:href="'#' + formInfo.icon"></use>
    </svg> -->
    <icon-select
      v-if="formIcon"
      :options.sync="formIcon"
      class="svg-input"
      :selectColor="false"
    ></icon-select>
    <!-- 可编辑文字 -->
    <div class="n-title-edit-form-name">
      <div
        class="n-title-edit__input_content n-title-edit-i18n"
        :class="{ active: isFocus }"
      >
        <j-i18n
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
            :maxlength="32"
            @focus="onFocus"
            @blur="onBlur"
            @keyup.enter.native="$event.target.blur()"
          >
            <template #suffix>
              <j-i18n-icon :i18n-key="i18nTitle" />
            </template>
          </el-input>
        </j-i18n>
      </div>
      <span
        @click="onFocus"
        class="n-title-edit-form-name__text"
        :style="{ visibility: !isFocus ? 'visible' : 'hidden' }"
      >
        {{ text }}
      </span>
    </div>
  </div>
</template>
<script setup>
import { computed, ref, watch, nextTick, onMounted, reactive } from 'vue';
import { caching, hussarAxiosRequestUtils } from 'hussar-base';
import iconSelect from '../NIconSelect/iconSelect.vue';
import * as _ from 'lodash';
import { KEY_FORM_TYPE, useI18n } from '@hussar/app-core-share';
import store from '../../store';
import { JI18nIcon, JI18n } from '@hussar/components';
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
});
const emit = defineEmits(['update']);
const visible = ref(true);
const formId = sessionStorage.getItem('formId');
const isFocus = ref(caching.session.get('NFormCreateNew'));

const formThemeColor = (formType = KEY_FORM_TYPE.NORMAL) => {
  switch (formType) {
    case KEY_FORM_TYPE.NORMAL:
      return '#6491F5';
    case KEY_FORM_TYPE.FLOW:
      return '#FAB55A';
    case KEY_FORM_TYPE.BOARD:
      return '#F07A75';
    case KEY_FORM_TYPE.CUSTOM:
      return '#74D4A9';
    default:
      return '#6491F5';
  }
};
const formIcon = computed({
  get: () => {
    return {
      icon: props.formInfo.icon,
      color: formThemeColor(props.formInfo.formType),
      type: '1',
    };
  },
  set: async (value) => {
    await hussarAxiosRequestUtils.postAction('/hussarNoCode/form/edit', {
      ...props.formInfo,
      formIcon: value.icon,
      formGroupId: groupId.value,
    });
    await store.dispatch('getFormBaseInfo', { formId });
    window.$message({
      type: 'success',
      message: '修改成功',
      customClass: 'jxd-el-message',
    });
    store.commit('setFormInfo', {
      ...store.state.formInfo,
      icon: value.icon,
    });
  },
});
const textInputRef = ref(null);

/**
 * 分组id
 */
const groupId = ref();
const name = computed(() => {
  return props.formInfo.title;
});
const text = ref(name.value);
watch(
  () => name.value,
  (newVal) => {
    text.value = newVal;
  }
);
const inputValue = ref(name.value);
const onFocus = () => {
  // visible.value = false;
  isFocus.value = true;
  inputValue.value = text.value;
  nextTick(() => {
    textInputRef.value.select();
  });
};

const onBlur = (e) => {
  isFocus.value = false;
  caching.session.set('NFormCreateNew', false);

  if (_.isEmpty(e.target.value.trim())) {
    text.value = name.value;
    return;
  }
  if (_.isEqual(name.value, text.value)) {
    return;
  }
  handleSaveText(e);
};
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
  const reg = /\//;
  if (reg.test(newName)) {
    window.$message({
      type: 'error',
      message: '不允许输入特殊字符/',
      customClass: 'jxd-el-message',
    });

    text.value = name.value;
    return;
  }
  text.value = newName;
  confirmSave(newName);
};
const confirmSave = async (newName, showMsg = true) => {
  try {
    store.commit('setFormInfo', {
      ...store.state.formInfo,
      title: newName,
    });
    await hussarAxiosRequestUtils.postAction('/hussarNoCode/form/edit', {
      ...props.formInfo,
      formName: newName,
      formGroupId: groupId.value,
      i18nKeys: safeJsonStringify(i18nKeys),
    });
    if (showMsg) {
      window.$message({
        type: 'success',
        message: '修改成功',
        customClass: 'jxd-el-message',
      });
    }
    // text.value = newName;
    emit('update', text.value);
  } catch {
    text.value = name.value;
  }
};
const i18nKeys = reactive({ formName: '' });
const title = computed(() => text.value);
const i18nTitle = computed(() => i18nKeys.formName);
const editName = _.debounce(() => {
  confirmSave(text.value, false);
}, 600);
const onI18nAdd = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.formName = langKey;
  if (langText) {
    text.value = langText['zh-CN'].substring(0, 32);
  }
  editName();
};
const onI18nDelete = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.formName = langKey;
  editName();
};
const onI18nChange = (value) => {
  if (!value) return;
  const { langKey, langText } = value;
  i18nKeys.formName = langKey;
  if (langText) {
    text.value = langText['zh-CN'].substring(0, 32);
  }
  editName();
};
onMounted(async () => {
  const formDetail = await hussarAxiosRequestUtils.getAction('/hussarNoCode/form/getDetailById', {
    formId,
  });
  groupId.value = formDetail.data.formGroupId;
  i18nKeys.formName = safeParseJson(formDetail.data.i18nKeys, {}).formName;
  if (caching.session.get('NFormCreateNew')) {
    nextTick(() => {
      textInputRef.value.select();
    });
  }
});
</script>
<style lang="scss">
.n-back-button-form-name {
  .icon-select-reference {
    border: none;
    background-color: #fff;
    &:hover {
      background-color: #348fe01a;
    }
  }
  .n-title-edit__input_content {
    display: flex;
    align-items: center;
    .el-input__inner {
      font-size: 16px;
      line-height: 16px;
      padding-left: 8px;
    }
  }

  .n-title-edit-form-name {
    width: 216px;
    display: flex;
    align-items: center;
    position: relative;
    height: 40px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: default;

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

  .el-input__inner {
    width: 216px;
    height: 32px;
    padding-left: 3px;
  }
  .n-back-button__text {
    font-size: 16px;
    padding: 3px 4px 5px 4px;
    line-height: 16px;
    &:hover {
      background: #348fe01a;
      border-radius: 4px;
    }
  }
}
.n-back-button {
  max-width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  padding-left: 13px;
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
      }
    }
  }
  .n-title-edit-i18n {
    ::v-deep .el-input__suffix {
      top: 0;
    }
  }
}
</style>
<style lang="scss" scoped>
.n-back-button-form-name {
  .icon-select-container {
    ::v-deep .icon-select-reference {
      width: 24px;
      height: 24px;
      display: flex;
      justify-content: center;
      align-items: center;

      .reference-icon {
        position: unset;
      }

      &:hover {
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
<style lang="scss" scoped>
.n-back-button {
  .icon-select-container {
    ::v-deep .icon-select-reference {
      width: 24px;
      height: 24px;
      display: flex;
      justify-content: center;
      align-items: center;

      .reference-icon {
        position: unset;
      }

      &:hover {
        .reference-icon {
          opacity: 1;
        }
        .mask {
          display: none;
        }
      }

      .h-icon {
        width: 16px !important;
        height: 16px !important;
        background-color: transparent !important;
        path {
          fill: var(--n-form-type-color);
        }
      }
    }
  }
}
</style>
