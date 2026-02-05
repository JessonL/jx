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
    <template v-if="!loading && printType === 'word'">
      <n-print-word-designer
        v-if="printType === 'word'"
        ref="printDesignerRef"
        useType="print"
        :app-id="queryObject.appId"
        :form-id="queryObject.formId"
        :id="tplDetail.id"
        :content="tplDetail.content"
        :name="tplName"
        :i18nKeys="i18nKeys"
        @saved="onTplSaved"
      />
    </template>
    <template v-if="!loading && printType === 'qrCode'">
      <n-print-bar-and-q-r-code-designer
        v-if="printType === 'qrCode'"
        ref="printDesignerRef"
        :app-id="queryObject.appId"
        :form-id="queryObject.formId"
        :id="tplDetail.id"
        :content="tplDetail.content"
        :name="tplName"
        :i18nKeys="i18nKeys"
        :printType="printType"
        @saved="onTplSaved"
      />
    </template>
    <template v-if="!loading && printType === 'barCode'">
      <n-print-bar-and-q-r-code-designer
        v-if="printType === 'barCode'"
        ref="printDesignerRef"
        :app-id="queryObject.appId"
        :form-id="queryObject.formId"
        :id="tplDetail.id"
        :content="tplDetail.content"
        :name="tplName"
        :i18nKeys="i18nKeys"
        :printType="printType"
        @saved="onTplSaved"
      />
    </template>
  </n-container>
</template>
<script setup>
import { computed, onBeforeMount, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { NPrintWordDesigner, NPrintBarAndQRCodeDesigner } from 'NoCodeCore';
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
const printDesignerRef = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();

const loading = ref(true);
const printType = ref(route.query.type);
const tplName = ref('未命名模板');
const tplDetail = ref({});
const tplId = computed(() => route.query.id);
/**
 * 打印模板详情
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
 * 打印模板保存事件处理
 * @param {string} tId 打印模板 ID
 */
const onTplSaved = (tId) => {
  if (tId !== tplId.value) {
    // 是新增的打印模板，则在路由中增加 tplId，侦听到后 tplId 变化会查询规则详情
    router.replace({
      name: 'PrintDesigner',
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
    if (printDesignerRef.value.onLeave) {
      printDesignerRef.value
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
      name: 'NPrintTemplates',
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
// 更新打印模板名称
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
  printDesignerRef.value.save().catch((err) => {
    console.log(err);
  });
}, 800);

// 点击保存
const onSave = () => {
  debouncedSave();
};

onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (printDesignerRef.value.onLeave) {
    printDesignerRef.value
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
