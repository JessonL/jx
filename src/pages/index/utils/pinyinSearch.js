import * as _ from 'lodash';

/**
 * 转化静态数据 添加拼音搜索规则
 * @param {*} data
 */
export const getSearchRule = (list, searchRule, pinyin) => {
  list.forEach((item) => {
    const id = item.id;
    const label = item.appName;
    // 添加汉字

    searchRule.add(id, label);
    // 获取拼音首字母
    searchRule.append(item.id, pinyin(label, { pattern: 'first', toneType: 'none', type: 'array' }).join(''));
    // 添加拼音全拼搜索
    searchRule.append(item.id, pinyin(label, { toneType: 'none', type: 'array' }).join(''));

    // 拼音全拼 加空格
    searchRule.append(id, pinyin(label, { toneType: 'none' }));
    // 添加首字母 空格
    searchRule.append(
      id,
      pinyin(label, {
        pattern: 'first',
        toneType: 'none',
      })
    );
  });
  return searchRule;
};

export const getSearchList = (searchRule, searchText, appList) => {
  if (searchText === '') {
    return _.cloneDeep(appList);
  } else {
    // 查询结果
    const result = searchRule.search(searchText);
    const list = appList.map((el) => {
      if (el.sysApplicationList && el.sysApplicationList.length > 0) {
        return {
          ...el,
          sysApplicationList: el.sysApplicationList.filter((item) => result.includes(item.id)),
        };
      } else {
        return el;
      }
    });
    return list.filter((el) => el.sysApplicationList && el.sysApplicationList.length > 0);
  }
};
