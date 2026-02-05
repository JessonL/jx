import { AxiosConfig, hussarAxiosRequest } from 'hussar-base';
import loading from './loading.js';
import axios from 'axios';
import { throttleAdapterEnhancer } from '@hussar/plugin-axios';

AxiosConfig.initAxios({
  baseURL: process.env.VUE_APP_HUSSAR_DEFAULT_API,
  loadingIns: loading,
  requestTimeout: 60 * 1000,
  requestFileTimeout: -1,
  singleMsg: true,
  requestInterceptor(config) {
    return config;
  },
  responseInterceptor(response) {
    return response;
  },
});

hussarAxiosRequest.defaults.adapter = throttleAdapterEnhancer(axios.defaults.adapter, { threshold: -1 });
