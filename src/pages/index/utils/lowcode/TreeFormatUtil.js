function isIncludeChild (node, ids, isCascader) {
  // 获取当前节点的ID
  const nodeId = node.value;
  // 检查当前节点的ID是否在给定的数组中
  if (ids && ids.includes(nodeId)) {
    return true;
  }
  // 级联下拉框时
  if (isCascader) {
    // 遍历子节点
    if (!node.children) return false;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (isIncludeChild(child, ids, isCascader)) {
        return true;
      }
    }
  } else {
    // 遍历子节点
    for (let i = 0; i < node.childrenList.length; i++) {
      const child = node.childrenList[i];
      if (isIncludeChild(child, ids)) {
        return true;
      }
    }
  }
  // 如果没有任何子节点的ID在给定的数组中，返回false
  return false;
};
/**
 *
 * @param {Array} data
 * @param {Array} arr
 * @param {Array} checkData
 * @returns {Array}
 */

export function formatDictToTreeData (data, arr = [], checkDatas, isShowNotUse) {
  const checkData = checkDatas ? checkDatas.split(',') : [];
  if (!isShowNotUse) {
    arr = formatNotShowNotUseDictToTreeData(data, [], checkData);
  } else {
    arr = formatShowNotUseDictToTreeData(data);
  }
  return arr;
};

export function formatNotShowNotUseDictToTreeData (data, arr = [], checkData) {
  let a = 0;
  data.forEach((item, index) => {
    let ifUse = true;
    if (typeof checkData === 'object') {
      ifUse = checkData && checkData.includes(item.value);
    } else {
      ifUse = checkData && checkData === item.value;
    }
    let isShow = false;
    if (item.childrenList && item.childrenList.length) {
      isShow = isIncludeChild(item, checkData);
    }
    let isShowChildren = false;
    if (!item.ifUse || item.ifUse === '1' || ifUse) {
      isShowChildren = true;
      arr.push({
        id: item.value,
        label: item.label,
        children: item.children
      });
    } else if (isShow) {
      isShowChildren = true;
      arr.push({
        id: item.value,
        label: item.label,
        disabled: item.ifUse,
        children: item.children
      });
    } else {
      a++;
    }
    if (item.childrenList && item.childrenList.length && isShowChildren && arr[index-a]) {
      arr[index-a].children = formatNotShowNotUseDictToTreeData(item.childrenList, [], checkData);
    }
  });
  return arr;
};
/**
 *
 * @param {Array} data
 * @param {Array} arr
 * @param {Array} checkData
 * @returns {Array}
 * 展示不启用字典时
 */
export function formatShowNotUseDictToTreeData (data, arr = []) {
  data.forEach((item, index) => {
    arr.push({
      id: item.value,
      label: item.label,
      children: item.children
    });
    if (item.childrenList && item.childrenList.length) {
      arr[index].children = formatShowNotUseDictToTreeData(item.childrenList);
    }
  });
  return arr;
};
/**
   *
   * @param {Array} data
   * @param {Function} getCurrentItem
   * @returns {Array}
   */
export function formatModelToTreeData (data, getCurrentItem = () => {}) {
  // 存储最终结果
  const options = [];
  // 存储所有节点数据
  const treeDataMap = {};
  // 存储根节点数据
  const rootMap = {};
  data.forEach((item) => {
    // 获取当前节点配置，将配置转化为id pid label
    const currentItem = getCurrentItem(item);
    // 判断当前节点是否存在，存在则合并children，不存在则新增
    let existItem = treeDataMap[currentItem.id];
    if (existItem) {
      existItem = {
        ...currentItem,
        children: existItem.children
      };
    } else {
      existItem = currentItem;
    }
    /**
       * 不存在的根节点中存储的子节点id为真正的根节点
       * 数据示例： [pid]: [childId, childId],
       * key为父节点id, value为子节点id数据
       * 判断当前节点是否在rootMap中存在，存在则删除
       */
    if (rootMap[existItem.id]) {
      delete rootMap[existItem.id];
    }
    // 存储当前节点
    treeDataMap[existItem.id] = existItem;
    if (existItem.pid) {
      let parent = treeDataMap[existItem.pid];
      // 判断父节点是否存在，不存在则新增, 并在treeDataMap中存储父节点
      if (!parent) {
        parent = {
          children: []
        };
        treeDataMap[existItem.pid] = parent;
      }
      // 在treeDataMap不存在真实的父节点，则以父节点id为key将当前节点id存储到rootMap中
      if (!parent || !parent.id) {
        if (!rootMap[existItem.pid]) {
          rootMap[existItem.pid] = [];
        }
        rootMap[existItem.pid].push(existItem.id);
      }
      parent.children.push(existItem);
    } else {
      rootMap[existItem.id] = [existItem.id];
    }
  });
  // 处理真正的根节点，以及选项
  Object.keys(rootMap).forEach((key) => {
    rootMap[key].forEach((id) => {
      if (treeDataMap[id].id) {
        options.push(treeDataMap[id]);
      }
    });
  });
  return options;
}

export function treeSelectRootDataLoad(treeData, isNewRoot, treePid) {
  const idArray = [];
  treeData.forEach(function (data) {
    idArray.push(data.id.toString());
  });
  const rootDataArray = [];
  treeData.forEach(function (data) {
    const pid = data.pid;
    if (isNewRoot && treePid) {
      if (pid == treePid) {
        const objTemp = {
          ...data,
        };
        rootDataArray.push(objTemp);
      }
    } else if (isNewRoot && !treePid) {
      if (pid === '#' || pid == '1' || pid == '11') {
        const objTemp = {
          ...data,
        };
        rootDataArray.push(objTemp);
      }
    } else {
      if (pid == '' || pid == null || pid == ' ' || idArray.indexOf(pid.toString()) < 0) {
        const objTemp = {
          ...data,
        };
        rootDataArray.push(objTemp);
      }
    }
  });
  return treeSelectChildrenDataLoad(treeData, rootDataArray);
}

// 级联下拉框不启用禁用时
export function cascaderNotShowNotUseDictToTreeData (data, arr = [], checkData) {
  let del = 0;
  data.forEach((item, index) => {
    let ifUse = true;
    if (typeof checkData === 'object') {
      ifUse = checkData && checkData.includes(item.value);
    } else {
      ifUse = checkData && checkData === item.value;
    }
    let isShow = false;
    if (item.children && item.children.length) {
      isShow = isIncludeChild(item, checkData, true);
    }
    let isShowChildren = false;
    if (!item.ifUse || item.ifUse === '1' || ifUse) {
      isShowChildren = true;
      arr.push({
        value: item.value,
        label: item.label,
        id: item.id,
        parentId: item.parentId,
        children: item.children
      });
    } else if (isShow) {
      isShowChildren = true;
      arr.push({
        value: item.value,
        label: item.label,
        disabled: item.ifUse === '0',
        id: item.id,
        parentId: item.parentId,
        children: item.children
      });
    } else {
      del++;
    }
    if (item.children && item.children.length && isShowChildren && arr[index - del]) {
      arr[index - del].children = cascaderNotShowNotUseDictToTreeData(item.children, [], checkData);
    }
  });
  return arr;
};

function treeSelectChildrenDataLoad(datas, rootDataArray) {
  for (let j = 0; j < rootDataArray.length; j++) {
    const dataArrayIndex = rootDataArray[j];
    const childrenArray = [];
    const id = dataArrayIndex.id;
    for (let i = 0; i < datas.length; i++) {
      const data = datas[i];
      const pid = data.pid;
      if (pid == id) {
        const objTem = {
          ...data,
        };
        childrenArray.push(objTem);
      }
    }
    dataArrayIndex.children = childrenArray;
    if (childrenArray.length > 0) {
      treeSelectChildrenDataLoad(datas, childrenArray);
    }
  }
  return rootDataArray;
}
