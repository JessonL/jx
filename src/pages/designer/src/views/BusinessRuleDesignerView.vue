<template>
  <n-container>
    <n-top-nav
      slot="header"
      tab-active="BusinessRuleDesigner"
      :formType="formType"
    >
      <n-back-button
        slot="left"
        editable
        :form-info="backBtnInfo"
        :show-form-icon="false"
        @click="onBack"
        @update="onUpdate"
      ></n-back-button>
      <!-- 默认插槽 -->
      <div></div>
      <n-top-button
        slot="right"
        type="save"
        @click="onSave"
      ></n-top-button>
    </n-top-nav>
    <n-business-rule-designer
      v-if="!loading"
      ref="ruleDesigner"
      :app-id="queryObject.appId"
      :form-id="queryObject.formId"
      :form-title="formInfo.title"
      :rule-name="ruleName"
      :rule-info="ruleInfo"
      @saved="onRuleSaved"
    />
  </n-container>
</template>
<script setup>
import { computed, onBeforeMount, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { NBusinessRuleDesigner } from 'NoCodeCore';
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router/composables';
import { NContainer } from '../components/NContainer';
import { NTopNav } from '../components/NTopNav';
import { getQueryString } from '../utils/index';
import { enableShortcuts, registerKeyFn, unRegisterKeyFn } from '@hussar/app-core-share';
import store from '../store/index';
import NTopButton from '../components/NButtons/NTopButton.vue';
import NFullscreenButton from '../components/NButtons/NFullscreenButton.vue';
import NBackButton from '../components/NButtons/NBackButton.vue';
import { getDetail, editRuleName } from '../api/businessRule.api';
import { useFormType } from '../useFormType';

const route = useRoute();
const router = useRouter();
const queryObject = getQueryString();
const ruleDesigner = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();

const loading = ref(true);
/**
 * 获取业务规则详情
 * @param {string} ruleId 业务规则 ID
 */
const getRule = (ruleId) => {
  getDetail(ruleId)
    .then((res) => {
      if (res.code === 10000) {
        ruleInfo.value = res.data;
        loading.value = false;
      }
    })
    .catch((err) => {
      console.warn(err);
    });
};
const ruleId = computed(() => {
  return route.query.ruleId;
});
watch(
  ruleId,
  (ruleId) => {
    console.log('watch ruleId: ', ruleId);
    if (ruleId) {
      // 请求接口获取
      getRule(ruleId);
    } else {
      loading.value = false;
    }
  },
  {
    immediate: true,
  }
);
const ruleInfo = ref({
  appId: queryObject.appId,
  entryId: queryObject.formId,
  sourceForm: queryObject.formId,
  ruleName: ruleId.value ? '' : '未命名业务规则',
  enable: true,
  trigger: '', // 触发动作
  condition: [], // 触发条件
  actions: [], // 执行动作
  timedRule: {
    firstTriggerTime: '',
    repeatRule: {
      type: 'only_once',
      customType: 'by_week',
      daysOfWeek: [],
      daysOfMonth: [],
      relativeRepeat: false,
    },
    endTriggerTime: '',
  },
});
/**
 * 业务规则保存事件处理
 * @param {string} rId 业务规则 ID
 */
const onRuleSaved = (rId) => {
  if (rId !== ruleId.value) {
    // 是新增的业务规则，则在路由中增加 ruleId，侦听到后 ruleId 变化会查询规则详情
    router.replace({
      name: 'BusinessRuleDesigner',
      query: {
        ...route.query,
        ruleId: rId,
      },
    });
  } else {
    getRule(rId);
  }
};
const formInfo = computed(() => {
  return store.state.formInfo;
});
const ruleName = computed({
  get: () => ruleInfo.value.ruleName,
  set: (val) => {
    ruleInfo.value.ruleName = val;
  },
});
const backBtnInfo = computed(() => {
  return {
    title: ruleName.value,
  };
});

// 点击返回
const onBack = () => {
  if (queryObject.returnUrl) {
    if (ruleDesigner.value.onLeave) {
      ruleDesigner.value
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
      name: 'NBusinessRules',
    });
  }
};

// 更新业务规则名称
const onUpdate = (text) => {
  console.log('onUpdate', text);
  if (ruleId.value) {
    if (text === ruleName.value) {
      return;
    }
    editRuleName(ruleId.value, text)
      .then((res) => {
        if (res.code === 10000) {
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
  }
  ruleName.value = text;
};

const debouncedSave = _.debounce(() => {
  ruleDesigner.value.save().catch((err) => {
    console.log(err);
  });
}, 100);

// 点击保存
const onSave = () => {
  debouncedSave();
};

onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (ruleDesigner.value.onLeave) {
    ruleDesigner.value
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
