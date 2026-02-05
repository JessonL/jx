<template>
  <n-container>
    <n-top-nav
      slot="header"
      tab-active="BusinessprintDesigner"
      :formType="formType"
    >
      <n-back-button
        slot="left"
        editable
        :isUseI18n="true"
        :form-info="backBtnInfo"
        :show-form-icon="false"
        @click="onBack"
        @update="onUpdate"
        @save="saveHandle"
      ></n-back-button>
      <!-- 默认插槽 -->
      <div></div>
      <n-top-button
        slot="right"
        type="save"
        @click="onSave"
      ></n-top-button>
    </n-top-nav>
    <template v-if="!loading">
      <n-print-word-designer
        v-if="printType === 'word'"
        ref="printWordDesignerRef"
        :app-id="queryObject.appId"
        :form-id="queryObject.formId"
        type="export"
        :id="tplDetail.id"
        :content="tplDetail.content"
        :name="tplName"
        :i18nKeys="i18nKeys"
        :tipLists="tipLists"
        :isHiddenApprovalOption="true"
        :fieldContrastTips="fieldContrastTips"
        @saved="onTplSaved"
      />
    </template>
  </n-container>
</template>
<script setup>
import { computed, onBeforeMount, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { NPrintWordDesigner } from 'NoCodeCore';
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router/composables';
import { NContainer } from '../components/NContainer';
import { NTopNav } from '../components/NTopNav';
import { getQueryString } from '../utils/index';
import { enableShortcuts, registerKeyFn, unRegisterKeyFn } from '@hussar/app-core-share';
import store from '../store/index';
import NTopButton from '../components/NButtons/NTopButton.vue';
import NFullscreenButton from '../components/NButtons/NFullscreenButton.vue';
import NBackButton from '../components/NButtons/NBackButton.vue';
import { updatePrintTemplate, getPrintTemplateDetail } from '../api/formSetting.api';
import { useFormType } from '../useFormType';

const route = useRoute();
const router = useRouter();
const queryObject = getQueryString();
const printWordDesignerRef = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();

const loading = ref(true);
const printType = ref(route.query.type);
const tplName = ref('未命名模板');
const tplDetail = ref({});
const tplId = computed(() => route.query.id);
const tipLists = ref(['在本地 Word 文件中编辑导出模板内容和样式。', '请根据「字段代码对照表」将对应字段的「字段代码」复制到你本地Word模板的表格中，「字段代码」应放置在表格的同一行。', '导出时会将已上传模板中的「字段代码」替换为对应数据的实际值。']);
const fieldContrastTips = ref(['图片字段代码提供四种呈现方式（例如图片字段代码：${字段名称#字段ID|size=30*20_auto}，表示图片在宽为 30mm、高为 20mm 的尺寸内自适应导出', '所有二维码和条形码的代码，包含对其导出时尺寸大小的配置，单位为毫米', '暂不支持「子表」相关字段导出']);

/**
 * 导出模板详情
 */
const getTplDetail = () => {
  getPrintTemplateDetail(tplId.value)
    .then((res) => {
      if (res.code === 10000) {
        tplDetail.value = res.data;
        printType.value = res.data.type;
        tplName.value = res.data.name;
        i18nKeys.value = res.data.i18nKeys || '';
      }
    })
    .finally(() => {
      loading.value = false;
    });
};
watch(
  tplId,
  (tplId) => {
    console.log('watch tplId: ', tplId);
    if (tplId) {
      // 请求接口获取
      getTplDetail(tplId);
    } else {
      loading.value = false;
    }
  },
  {
    immediate: true,
  }
);

/**
 * 导出模板保存事件处理
 * @param {string} tId 导出模板 ID
 */
const onTplSaved = (tId) => {
  if (tId !== tplId.value) {
    // 是新增的导出模板，则在路由中增加 tplId，侦听到后 tplId 变化会查询规则详情
    router.replace({
      name: 'ExportTemplateDesigner',
      query: {
        ...route.query,
        id: tId,
      },
    });
  } else {
    getTplDetail(tId);
  }
};
const formInfo = computed(() => {
  return store.state.formInfo;
});
const backBtnInfo = computed(() => {
  return {
    title: tplName.value,
    i18nKeys: i18nKeys.value,
  };
});

// 点击返回
const onBack = () => {
  if (queryObject.returnUrl) {
    if (printWordDesignerRef.value.onLeave) {
      printWordDesignerRef.value
        .onLeave()
        .then(() => {
          location.href = queryObject.returnUrl;
        })
        .catch((err) => {
          console.warn(err);
        });
    }
  } else {
    router.push({
      name: 'NDataExoprtTemplate',
    });
  }
};
const i18nKeys = ref('');
const saveHandle = (option) => {
  const { name, i18n } = option;
  i18nKeys.value = i18n;
  if (tplId.value) {
    confirmUpdate(name, false);
  }
  tplName.value = name;
};
const confirmUpdate = (name, showMsg = true) => {
  updatePrintTemplate({
    id: tplId.value,
    name,
    i18nKeys: i18nKeys.value,
  })
    .then((res) => {
      if (res.code === 10000 && showMsg) {
        window.$message({
          message: '新名称已保存',
          type: 'success',
          customClass: 'jxd-el-message',
        });
      }
    })
    .catch((err) => {
      console.warn(err);
    });
};
// 更新导出模板名称
const onUpdate = (name) => {
  console.log('onUpdate', name);
  if (tplId.value) {
    if (name === tplName.value) {
      return;
    }
    confirmUpdate(name);
  }
  tplName.value = name;
};

const debouncedSave = _.debounce(() => {
  printWordDesignerRef.value.save().catch((err) => {
    console.log(err);
  });
}, 100);

// 点击保存
const onSave = () => {
  debouncedSave();
};

onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (printWordDesignerRef.value.onLeave) {
    printWordDesignerRef.value
      .onLeave()
      .then(() => {
        next();
      })
      .catch(() => {
        next(false);
      });
  } else {
    next();
  }
});

onMounted(() => {
  enableShortcuts();
  registerKeyFn('ctrl-s', onSave);
  // registerKeyFn('shift-f', () => {
  //   fullscreenBtnRef.value?.onClick();
  // });
});

onBeforeUnmount(() => {
  unRegisterKeyFn('ctrl-s');
  // unRegisterKeyFn('shift-f');
});
</script>
