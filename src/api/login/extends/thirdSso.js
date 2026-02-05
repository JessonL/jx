import { caching, HussarPasswordEncryption, tokenUtil } from 'hussar-base';
import { urlParse } from '@hussar/toolbox';
import * as _ from 'lodash';
import { checkToken, getToken } from '@/api/loginApi';
import store from '@/pages/index/store';
export async function login(to, from, next) {
  const query = urlParse(window.location.href);
  const searchObject = query.searchObject;
  const token = tokenUtil.getToken();
  // 南瑞
  if (!token && searchObject.accessToken) {
    await store.dispatch('getBaseDataEncryption');
    const enabledEncrypt = store.state.user.enablePwEncryption;
    const params = {
      username: 'noNeed',
      password: 'default',
      kaptcha: '',
      isIndex: 'index',
      totp: '',
      kaptchasuffix: ''
    };
    // 是否加密
    if (enabledEncrypt) {
      // 加密
      const encryptionUtils = new HussarPasswordEncryption();
      params.password = encryptionUtils.encrypt(params.password);
    }
    await store.dispatch('Login', {
      userInfo: params,
      headers: {
        loginCode: searchObject.accessToken,
        loginType: 'thirdSso'
      }
    });
    caching.local.set('loginType', 'thirdSso');
    caching.local.set('loginCode', searchObject.accessToken);
    // window.location.reload();
    next({
      path: to.path,
      replace: true
    });
  } else {
    // TODO: 有token情况 跳转的页面
    next();
  }
}
