import { reactive, ref, watch } from 'vue';
import {
  hussarAxiosRequestUtils,
  HussarPasswordEncryption,
  useStore,
  useI18n$t,
  caching,
  tenantUtils
} from 'hussar-base';
import { v1 as uuid } from 'uuid';
import { LoginApi } from '@/api/loginApi';
import { useRouter, useRoute } from 'vue-router/composables';
import { sm3Checksum } from 'hussar-crypto';
import { initI18n_public, loadI18nMessagesAsync_public, hussar_t, setCacheLangMessages, setCacheActiveLang, setI18nLanguage } from 'hussar-i18n';
import user from "@/pages/index/store/modules/user";
import { useI18nInternat } from '@/utils/useI18n';
export function useLogin() {
  const $store = useStore();
  const $router = useRouter();
  const $route = useRoute();
  const $t = useI18n$t();

  const loginForm = reactive({
    username: '',
    p_d: '',
    kaptcha: '',
    totp: '',
    kaptchasuffix: ''
  });
  const validateUserName = (rule, value, callback) => {
    if (value === '') {
      callback(new Error(hussar_t({ key: 'login.userNameNotNull', fallbackStr: '用户名不能为空' })));
      showUsrInputStyle.value = 'inputStyle';
    } else {
      showUsrInputStyle.value = '';
      callback();
    }
  };
  const validatePwd = (rule, value, callback) => {
    if (value === '') {
      callback(new Error(hussar_t({ key: 'login.passwordNotNull', fallbackStr: '密码不能为空' })));
      showPwdInputStyle.value = 'inputStyle';
    } else {
      showPwdInputStyle.value = '';
      callback();
    }
  };
  const validateKaptcha = (rule, value, callback) => {
    if (value === '') {
      callback(new Error(hussar_t({ key: 'login.verificationNotNull', fallbackStr: '验证码不能为空' })));
      showKapInputStyle.value = 'inputStyle';
    } else {
      showKapInputStyle.value = '';
      callback();
    }
  };
  const validateTotp = (rule, value, callback) => {
    if (value === '') {
      callback(new Error(hussar_t({ key: 'login.DPasswordNotNull', fallbackStr: '动态密码不能为空' })));
      showTotpInputStyle.value = 'inputStyle';
    } else {
      showTotpInputStyle.value = '';
      callback();
    }
  };
  const rules = reactive({
    username: [
      { validator: validateUserName, trigger: 'blur' }
    ],
    p_d: [
      { validator: validatePwd, trigger: 'blur' }
    ],
    kaptcha: [
      { validator: validateKaptcha, trigger: 'blur' }
    ],
    totp: [
      { validator: validateTotp, trigger: 'blur' }
    ]
  });

  const loading = ref(false);
  const kaptchaUrl = ref('');
  // 是否展示动态密码
  const showTotp = ref(false);
  // 是否展示验证码
  const showKaptcha = ref(false);
  const remberPwdChecked = ref(false);

  const redirect = ref('');
  const loginFormRef = ref('');
  const showUsrInputStyle = ref('');
  const showPwdInputStyle = ref('');
  const showKapInputStyle = ref('');
  const showTotpInputStyle = ref('');
  const isOpen = ref(false);
  const selectedLang = ref('英语');
  const langData = ref([]);
  watch($route, () => {
    redirect.value = $route.query && $route.query.redirect;
  });

  function initInternational() {
    initI18n_public()
      .then(({ i18nData, activeLang }) => {
        isOpen.value = i18nData.enabled;
        if (!i18nData.enabled) {
          const { useQueryAllZhLangPack } = useI18nInternat();
          useQueryAllZhLangPack().then((data) => {
            setCacheActiveLang({ lang: 'zh-CN' });
            setCacheLangMessages({ lang: 'zh-CN', messages: data });
            setI18nLanguage('zh-CN', data);
          });
        }
        langData.value = i18nData.sysMultiLangs;
        selectedLang.value = activeLang.langName;
        const newLan = langData.value.find((item) => item.langName === selectedLang.value);
        if (newLan) {
          newLan.disabled = true;
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function handleCommand(val) {
    const oldLan = langData.value.find((item) => item.langName === selectedLang.value);
    if (oldLan) {
      oldLan.disabled = false;
    }
    selectedLang.value = val || '';
    const newLan = langData.value.find((item) => item.langName === val);
    // 切换语种时清空表单验证信息
    loginFormRef.value.clearValidate();
    if (newLan) {
      newLan.disabled = true;
      loadI18nMessagesAsync_public(newLan.langCode, true);
    }
  }

  /**
   * 跳转到忘记密码
   */
  function forgetPwd() {
    const tcodeInUrl = tenantUtils.getTCodeFromURL();
    let path = '/forgetPwd';
    if (tcodeInUrl) {
      path = path + '?tcode=' + tcodeInUrl;
    }
    $router.push({
      path
    });
  }

  /**
   * 点击登录按钮触发
   */
  function handleLogin() {
    if (loading.value) {
      return;
    }
    if (loginForm.username === '') {
      loginFormRef.value.validateField('username');
      showUsrInputStyle.value = 'inputStyle';
      return;
    }
    if (loginForm.p_d === '') {
      loginFormRef.value.validateField('p_d');
      showPwdInputStyle.value = 'inputStyle';
      return;
    }
    if (showKaptcha.value && loginForm.kaptcha === '') {
      loginFormRef.value.validateField('kaptcha');
      showKapInputStyle.value = 'inputStyle';
      return;
    }
    if (showTotp.value && loginForm.totp === '') {
      loginFormRef.value.validateField('totp');
      showTotpInputStyle.value = 'inputStyle';
      return;
    }
    loading.value = true;
    const passwordEncryption = new HussarPasswordEncryption();
    const password = passwordEncryption.encrypt(loginForm.p_d);
    const userInfo = {
      username: loginForm.username,
      password, // pwd
      code: '',
      randomStr: 'blockPuzzle',
      isIndex: 'index',
      kaptcha: loginForm.kaptcha,
      totp: loginForm.totp,
      kaptchasuffix: loginForm.kaptchasuffix,
    };
    var param = {
      username: userInfo.username,
    }
    if (user.state.tenantEnable) {
      hussarAxiosRequestUtils.getAction(LoginApi.getTenantConfig).then((res) => {
        if (res.code === 10000) {
          hussarAxiosRequestUtils.getAction(LoginApi.getTenantMsg, param).then((res) => {
            var headers = {
              seckey: sm3Checksum(loginForm.username + password),
            };
            caching.local.set('tcode', res.data.tenantCode);
            if (res.code === 10000) {
              $store.dispatch('Login', { userInfo, headers }).then(() => {
                let query = {};
                let path = $route.query.redirect;
                const isOuter = !!$route.query.outer; // 是否为外部跳转
                if (isOuter) {
                  loading.value = false;
                  window.location.href = path;
                } else {
                  if (!path) {
                    path = '/';
                    query = {
                      ...$route.query
                    };
                  } else {
                    const tempArr = path.split('?');
                    const paramsPath = tempArr.slice(1).join('?');
                    const mySearchParams = new URLSearchParams(paramsPath);
                    for (const [key, value] of mySearchParams) {
                      query[key] = value;
                    }
                    query = {
                      ...query,
                      ...$route.query
                    };
                    delete query.redirect;
                  }
                  const redirectPath = path.split('?')[0];
                  $router.replace({ path: redirectPath, query: query }).finally(() => {
                    loading.value = false;
                  });
                }
              }).catch(() => {
                loginForm.kaptcha = '';
                loginForm.totp = '';
                loading.value = false;
                if (showKaptcha.value) {
                  getKaptcha();
                }
              });
            }
          })
        }
      })

    } else {
      var headers = {
        seckey: sm3Checksum(loginForm.username + password)
      };
        $store.dispatch('Login', { userInfo, headers }).then(() => {
          let query = {};
          let path = $route.query.redirect;
          const isOuter = !!$route.query.outer; // 是否为外部跳转
          if (isOuter) {
            loading.value = false;
            window.location.href = path;
          } else {
            if (!path) {
              path = '/';
              query = {
                ...$route.query
              };
            } else {
              const tempArr = path.split('?');
              const paramsPath = tempArr.slice(1).join('?');
              const mySearchParams = new URLSearchParams(paramsPath);
              for (const [key, value] of mySearchParams) {
                query[key] = value;
              }
              query = {
                ...query,
                ...$route.query
              };
              delete query.redirect;
            }
            const redirectPath = path.split('?')[0];
            $router.replace({ path: redirectPath, query: query }).finally(() => {
              loading.value = false;
            });
          }
        }).catch(() => {
          loginForm.kaptcha = '';
          loginForm.totp = '';
          loading.value = false;
          if (showKaptcha.value) {
            getKaptcha();
          }
        });
    }



  }

  /**
   * 获取是否开启验证码
   */
  function checkVerificationCodeShow() {
    // /frontLogin/getTotpKapcha
    hussarAxiosRequestUtils.getAction(LoginApi.getTotpKapcha).then(res => {
      if (res.code === 10000) {
        // 是否开启动态密码
        showTotp.value = res.data.totp;
        // 是否开启验证码
        showKaptcha.value = res.data.indexKaptcha;
        if (showKaptcha.value) {
          getKaptcha();
        }
      }
    });
  }

  /**
   * 获取验证码
   */
  function getKaptcha() {
    const api = window.baseUrl;
    const randomUuid = uuid();
    loginForm.kaptchasuffix = randomUuid;
    kaptchaUrl.value = api + LoginApi.getKaptchaUrl + '?t=' + new Date().getTime() + '&kaptchasuffix=' + randomUuid;
  }

  return {
    rules,
    showUsrInputStyle,
    showPwdInputStyle,
    showKapInputStyle,
    showTotpInputStyle,
    loginFormRef,
    loginForm,
    loading,
    showTotp,
    showKaptcha,
    remberPwdChecked,
    kaptchaUrl,
    forgetPwd,
    handleLogin,
    getKaptcha,
    checkVerificationCodeShow,
    isOpen,
    selectedLang,
    langData,
    initInternational,
    handleCommand
  };
}
