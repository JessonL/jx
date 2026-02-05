import { hussarAxiosRequestUtils } from 'hussar-base';

export const useI18nInternat = () => {
  // 新增文案
  const useAdd = () => {
    return hussarAxiosRequestUtils
      .postAction('/hussarBase/langPack/add', {
        langList: ['简体中文', '英语'],
      })
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 更新文案
  const useUpdate = (data) => {
    return hussarAxiosRequestUtils
      .postAction('/hussarBase/langPack/update', data)
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 查询文案
  const useQueryList = (keyword) => {
    return hussarAxiosRequestUtils
      .getAction('/hussarBase/langPack/queryList', {
        appId: '',
        langText: keyword,
        pageIndex: 1,
        pageSize: 100,
        type: 'custom',
      })
      .then((res) => {
        if (res.data) {
          return Promise.resolve(res.data.content);
        } else {
          return Promise.resolve([]);
        }
      })
      .catch((err) => {
        console.log(err);
        return Promise.resolve([]);
      });
  };

  /**
   * 查询多语言语种列表
   * @returns
   */
  const useLangList = () => {
    return hussarAxiosRequestUtils
      .getAction(
        '/hussarBase/lang/getLangList',
        {
          appId: '',
        },
        { throttle: { threshold: 2000 }}
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  const useQueryLangByKey = (key) => {
    return hussarAxiosRequestUtils
      .getAction('/hussarBase/langPack/getTextByLangKey', {
        langKey: key,
      })
      .then((res) => {
        if (res.success) {
          if (res.data && res.data.langKey) {
            return Promise.resolve(res.data);
          }
        }
        return Promise.reject(res);
      });
  };

  /**
   * 查询多语言语种列表
   * @returns
   */
  const useLangListPublic = () => {
    return hussarAxiosRequestUtils
      .getAction(
        '/public_base_release/hussarBase/lang/getLangList',
        {
          appId: '',
        },
        { throttle: { threshold: 2000 }}
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 语言包全量获取
  const useI18nMessagesByLang = (lang) => {
    return hussarAxiosRequestUtils
      .getAction(
        '/hussarBase/langPack/getTextListByLang',
        { lang },
        { throttle: { threshold: 2000 }}
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 语言包全量获取（白名单）
  const useI18nMessagesByLangPublic = (lang) => {
    return hussarAxiosRequestUtils
      .getAction(
        '/public_base_release/hussarBase/langPack/getTextListByLang',
        { lang },
        { throttle: { threshold: 2000 }}
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 获取增量语言包
  const useQueryMessageByLastTime = (lastTime, lang) => {
    return hussarAxiosRequestUtils
      .getAction(
        '/hussarBase/langPack/getUpdateLangPack?lastTime=' +
          lastTime +
          '&locale=' +
          lang
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 获取是否开启国际化
  const useIsOpenI18n = () => {
    return hussarAxiosRequestUtils
      .getAction('/hussarBase/langConfig/getEnableLang')
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  // 关闭国际化时拉取全量中文语言包
  const useQueryAllZhLangPack = () => {
    return hussarAxiosRequestUtils
      .getAction('/hussarBase/langConfig/getAllZhLangPack')
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        } else {
          return Promise.reject(res);
        }
      });
  };

  return {
    useAdd,
    useUpdate,
    useQueryList,
    useLangList,
    useQueryLangByKey,
    useLangListPublic,
    useI18nMessagesByLang,
    useI18nMessagesByLangPublic,
    useQueryMessageByLastTime,
    useIsOpenI18n,
    useQueryAllZhLangPack,
  };
};
