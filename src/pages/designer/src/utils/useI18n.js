import { axios } from 'BaseCore';

export const useI18nInternat = () => {
  // 新增文案
  const useAdd = () => (
    axios
      .postJson('/hussarBase/langPack/add', {
        langList: ['简体中文', '英语'],
      })
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        }
        return Promise.reject(res);
      })
  );

  const useUpdate = (data) => (
    axios.postJson('/hussarBase/langPack/update', data).then((res) => {
      if (res.success) {
        return Promise.resolve(res.data);
      }
      return Promise.reject(res);
    })
  );

  // 查询文案
  const useQueryList = (keyword) => (
    axios
      .get('/hussarBase/langPack/queryList', {
        appId: '',
        langText: keyword,
        pageIndex: 1,
        pageSize: 100,
        type: 'custom',
      })
      .then((res) => {
        if (res.data) {
          return Promise.resolve(res.data.content);
        }
        return Promise.resolve([]);
      })
      .catch((err) => {
        console.log(err);
        return Promise.resolve([]);
      })
  );

  /**
   * 查询多语言语种列表
   * @returns
   */
  const useLangList = () => (
    axios
      .get(
        '/hussarBase/lang/getLangList',
        {
          appId: '',
        },
        { throttle: { threshold: 2000 } },
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        }
        return Promise.reject(res);
      })
  );

  const useQueryLangByKey = (key) => (
    axios
      .get('/hussarBase/langPack/getTextByLangKey', {
        langKey: key,
      })
      .then((res) => {
        if (res.success) {
          if (res.data && res.data.langKey) {
            return Promise.resolve(res.data);
          }
        }
        return Promise.reject(res);
      })
  );

  /**
查询多语言语种列表
  * @returns
  */
  const useLangListPublic = () => (
    axios
      .get(
        '/public_release/hussarBase/lang/getLangList',
        {
          appId: '',
        },
        { throttle: { threshold: 2000 } },
      )
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        }
        return Promise.reject(res);
      })
  );

  // 语言包全量获取
  const useI18nMessagesByLang = (lang) => (
    axios.get('/hussarBase/langPack/getTextListByLang', { lang }, { throttle: { threshold: 2000 } }).then((res) => {
      if (res.success) {
        return Promise.resolve(res.data);
      }
      return Promise.reject(res);
    })
  );

  // 语言包全量获取（白名单）
  const useI18nMessagesByLangPublic = (lang) => (
    axios.get('/public_release/hussarBase/langPack/getTextListByLang', { lang }, { throttle: { threshold: 2000 } }).then((res) => {
      if (res.success) {
        return Promise.resolve(res.data);
      }
      return Promise.reject(res);
    })
  );

  // 获取增量语言包
  const useQueryMessageByLastTime = (lastTime) => (
    axios
      .get(`/hussarBase/langPack/getUpdateLangPack?lastTime= ${lastTime}`)
      .then((res) => {
        if (res.success) {
          return Promise.resolve(res.data);
        }
        return Promise.reject(res);
      })
  );

  // 获取是否开启国际化
  const useIsOpenI18n = () => (
    axios.get('/hussarBase/langConfig/getEnableLang').then((res) => {
      if (res.success) {
        return Promise.resolve(res.data);
      }
      return Promise.reject(res);
    })
  );

  // 关闭国际化时拉取全量中文语言包
  const useQueryAllZhLangPack = () => (
    axios.get('/hussarBase/langConfig/getAllZhLangPack').then((res) => {
      if (res.success) {
        return Promise.resolve(res.data);
      }
      return Promise.reject(res);
    })
  );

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

export default useI18nInternat;
