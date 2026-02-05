<template>
  <div class="edit-form-info">
    <el-form
      ref="editForm"
      :model="formInfo"
      :validate-on-rule-change="false"
      :rules="rules"
      class="edit-form"
    >
      <el-form-item
        prop="formName"
        label="表单名称"
      >
        <el-input
          placeholder="请输入表单名称"
          autocomplete="off"
          v-model.trim="formInfo.formName"
          :class="[{ isError: isError }]"
          @blur="isShowError()"
        />
      </el-form-item>
      <el-form-item
        prop="formGroupId"
        label="表单分组"
      >
        <j-select
          @hide="onHide"
          v-model="formGroupId"
          :options="
            groupList.map((item) => {
              return {
                label: item.groupName,
                value: item.id,
              };
            })
          "
        >
          <template #footer>
            <select-create-group
              ref="SelectCreateGroupRef"
              :completeFn="confirmName"
              buttonText="新增分组"
              placeholder="请输入分组名称，支持回车创建"
            ></select-create-group>
          </template>
        </j-select>
        <!-- <el-select
          v-model="formGroupId"
          placeholder="请选择分组"
          filterable
          popper-class="selectFormGroup"
          ref="select"
        >
          <el-option
            v-for="option in groupList"
            :key="option.id"
            :label="option.groupName"
            :value="option.id"
          />
        </el-select> -->
      </el-form-item>
      <el-form-item
        prop="formIcon"
        label="表单图标"
      >
        <icon-select
          :options.sync="formIconInfo"
          class="svg-input"
          :selectColor="false"
        ></icon-select>
      </el-form-item>
    </el-form>
    <div class="form-button">
      <el-button
        class="cancel-button"
        type="primary"
        plain
        @click="closeFn()"
      >
        取消
      </el-button>
      <el-button
        class="confirm-button"
        type="primary"
        @click="save()"
        :loading="isLoading"
      >
        确定
      </el-button>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import iconSelect from '../../components/NIconSelect/iconSelect.vue';
import { KEY_GROUP_DEFAULT_ID } from '../../enum/index.js';
import { saveForm, addFormGroup, getFormGroupList } from '../../api/form.api.js';
import store from '../../store';
import { JSelect } from '@hussar/components';
import SelectCreateGroup from './selectCreateGroup.vue';
const props = defineProps({
  formItem: {
    type: Object,
    default: () => ({}),
  },
  formGroupList: {
    type: Array,
    default: () => [],
  },
  closeFn: {
    type: Function,
    default: () => {},
  },
  completeFn: {
    type: Function,
    default: () => {},
  },
});

const isLoading = ref(false);
const editForm = ref(null);
// 表单详情
const formInfo = ref(_.cloneDeep(props.formItem) || {});

// 表单分组列表
const groupList = ref(props.formGroupList || []);

const formGroupId = ref(props.formItem.formGroupId === null ? KEY_GROUP_DEFAULT_ID : props.formItem.formGroupId);

// 表单规则
const rules = ref({
  formName: [
    { required: true, message: '此项为必填项', trigger: 'blur' },
    { max: 32, message: '表单名称最多可输入32个字符', trigger: 'blur' },
  ],
});

// 是否错误
const isError = ref(false);

// 图标信息
const formIconInfo = ref({
  icon: formInfo.value.formIcon,
  color: formInfo.value.formIconColor,
  type: formInfo.value.formIconType,
});

const isShowError = () => {
  if (formInfo.value.formName === '' || formInfo.value.formName.length > 32) {
    isError.value = true;
  } else {
    isError.value = false;
  }
};

const SelectCreateGroupRef = ref(null);
/**
 * 监听分组选择隐藏
 */
const onHide = () => {
  if (SelectCreateGroupRef.value) {
    SelectCreateGroupRef.value.reset();
  }
};

// 获取所有分组
const getGroupList = () => {
  getFormGroupList(formInfo.value.appId)
    .then((res) => {
      if (res.code === 10000) {
        const haveGroupList = res.data;
        if (!_.isEmpty(haveGroupList)) {
          groupList.value = [
            {
              id: KEY_GROUP_DEFAULT_ID,
              groupName: '未分组',
            },
            ...haveGroupList,
          ];
        }
        console.log(groupList.value, 798797);
      }
    })
    .catch((err) => {});
};
// // 确定分组名称
const confirmName = (value) => {
  const params = {
    appId: formInfo.value.appId,
    groupIcon: 'caidan_folder_close',
    groupIconColor: '#6491F5',
    groupIconType: '1',
    groupName: value,
    id: '',
  };

  addFormGroup(params)
    .then((res) => {
      if (res.code === 10000) {
        getGroupList();
      }
    })
    .catch(() => {});
};

// 保存，修改表单
const save = () => {
  editForm.value.validate((valid) => {
    if (!valid) {
      isError.value = true;
      return;
    }
    isError.value = false;
    isLoading.value = true;
    const params = {
      appId: formInfo.value.appId,
      formGroupId: formGroupId.value === KEY_GROUP_DEFAULT_ID ? null : formGroupId.value,
      formIcon: formIconInfo.value.icon,
      formIconColor: formIconInfo.value.color,
      formIconType: formIconInfo.value.type,
      id: formInfo.value.id,
      formName: formInfo.value.formName,
    };
    saveForm(params)
      .then(async (res) => {
        if (res.code === 10000) {
          await store.dispatch('getFormBaseInfo', { formId: formInfo.value.id });
          isLoading.value = false;
          props.completeFn();
          props.closeFn();
          // 修改表单信息·
        }
      })
      .catch(() => {
        window.$message({
          message: '保存失败',
          type: 'success',
          customClass: 'jxd-el-message',
        });
      });
  });
};
</script>

<style lang="scss">
.edit-form-dialog {
  box-shadow: 0 5px 50px 0 #121d6a33;
  .el-dialog {
    border-radius: 4px;

    .el-dialog__header {
      display: flex;
      justify-content: space-between;
      padding: 10px 16px;

      .el-dialog__title {
        color: #333651;
        font-size: 16px;
      }

      .el-dialog__headerbtn {
        top: 10px;
        right: 13px;
      }
    }
    .el-dialog__body {
      .edit-form-info {
        .edit-form {
          padding: 16px 24px 36px;
          border-top: 1px solid #eaeaea;
          border-bottom: 1px solid #eaeaea;
          .el-form-item {
            display: flex;
            flex-direction: column;
            margin-bottom: 16px;
            &.is-required:not(.is-no-asterisk) > .el-form-item__label:before {
              position: absolute;
              left: 16px;
            }

            .el-form-item__label {
              margin-bottom: 6px;
              color: #545672;
              font-weight: 400;
              font-size: 14px;
              line-height: unset;
              text-align: left;
            }
            .el-form-item__content {
              height: 32px;
              .el-input {
                .el-input__inner {
                  width: 100%;
                  height: 32px;
                  color: #333651;
                  font-size: 14px;
                  border: 1px solid #d9d9d9;
                  padding: 0 8px;
                }
              }
              .isError {
                .el-input__inner {
                  border: 1px solid #f56c6c;
                }
              }
              .el-form-item__error {
                margin-top: 2px;
              }
              .el-select {
                width: 100%;
              }
              .icon-select {
                .el-popover__reference-wrapper {
                  .mask {
                    height: 20px;
                    .h-fill.h-icon {
                      position: absolute;
                      top: 0px;
                    }
                  }
                }
              }
            }
            &:nth-child(3) {
              margin-bottom: 0;
            }
          }
        }
        .form-button {
          padding: 10px 16px;
          text-align: right;
          .el-button {
            padding: 8px 15px;
            border-radius: 2px;
            &.cancel-button {
              color: #2794f8;
              background-color: #fff;
              border: 1px solid #2794f8;
              &:hover {
                background-color: #e9f4fe;
              }
            }
          }
        }
      }
    }
  }
}
.el-select-dropdown.selectFormGroup.el-popper {
  margin-top: 4px !important;
  .el-select-dropdown__wrap.el-scrollbar__wrap {
    // overflow: unset;
    .el-select-dropdown__item {
      height: 34px;
      display: flex;
      align-items: center;
      &.selected {
        background-color: #e9f4fe;
      }
    }
    .el-scrollbar__thumb {
      height: 0 !important;
    }
  }
  .search-input {
    width: 100%;
    margin-right: 0;
    position: sticky;
    top: 0;
    z-index: 999;
    background-color: #fff;
    // border-bottom: 1px solid #eaeaea;

    .el-input__inner {
      padding-left: 28px;
      border: 0;
    }
    .el-input__inner::placeholder {
      color: #a7a7a7;
    }
  }
  .form-group {
    padding: 12px 16px;
    border-top: 1px solid #eaeaea;
    position: sticky;
    bottom: 0;
    background-color: #fff;
    .add-button {
      color: #2794f8;
      font-size: 12px;
      cursor: pointer;
      &:hover {
        color: #54aaf8;
      }
    }
    .group-button {
      button {
        margin-top: 8px;
        padding: 4px 8px;
        font-size: 12px;
        border-radius: 2px;
      }
      .cancel {
        background: #fff;
        &:hover {
          color: #2794f8;
          background-color: #e9f4fe;
        }
      }
    }
  }
  .add-form-group {
    padding: 8px;
    .groupName {
      width: 100%;
      height: 24px;
      padding: 0 8px;
      color: #333651;
      border: 1px solid #2794f8;
      &::-webkit-input-placeholder {
        color: #a7a7a7;
      }
    }
  }
  .popper__arrow {
    display: none;
  }
}
</style>
