import { hussarAxiosRequestUtils, tokenUtil } from 'hussar-base';
import { LoginApi } from '@/api/loginApi';
import * as flowAuth from '@/api/bpm/flowAuth';

const elPermission = {
  state: {
    elRolePermission: [],
    elFlowPermission: [],
    modifyConfigurationOnline: false
  },
  mutations: {
    SET_EL_ROLE_PERMISSION: (state, status) => {
      state.elRolePermission.push(status);
    },
    SET_EL_FLOW_PERMISSION: (state, status) => {
      state.elFlowPermission.push(status);
    },
    SET_MODIFY_CONFIGURATION_ONLINE: (state, status) => {
      state.modifyConfigurationOnline = status;
    }
  },
  actions: {
    async getElRolePermission({ commit }, options) {
      const resData = await hussarAxiosRequestUtils.getAction(LoginApi.getRoleElPermission, options);
      if (resData.code === 10000 && resData.data.length > 0) {
        return new Promise((resolve, reject) => {
          // setTimeout(() => {
          commit('SET_EL_ROLE_PERMISSION', resData.data[0]);
          resolve();
          // },7000);
        });
      }
    },
    async getElFlowPermission({ commit }, options) {
      const resData = await flowAuth.getAllAuthConfigs(options);
      if (resData.data && resData.data.length > 0) {
        if (options.taskDefinitionKey === undefined) {
          options.taskDefinitionKey = '';
        }
        resData.data.forEach(item => {
          if (item.processKey === options.processKey && item.taskDefinitionKey === options.taskDefinitionKey) {
            commit('SET_EL_FLOW_PERMISSION', item);
          }
        });
      }
    },
    async getModifyConfigurationOnline({ commit }) {
      const resData = await flowAuth.getOnlineConfig();
      if (resData && resData.msg === 'true') {
        commit('SET_MODIFY_CONFIGURATION_ONLINE', true);
      }
    },
    setElRolePermission({ commit }, status) {
      commit('SET_EL_ROLE_PERMISSION', status);
    },
    setElFlowPermission({ commit }, status) {
      commit('SET_EL_FLOW_PERMISSION', status);
    },
    setModifyConfigurationOnline({ commit }, status) {
      commit('SET_MODIFY_CONFIGURATION_ONLINE', status);
    }
  }
};

export default elPermission;
