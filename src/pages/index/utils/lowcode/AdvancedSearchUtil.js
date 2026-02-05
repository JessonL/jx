function advancedSearchNoTitleShowMorePublic(key, self) {
  self[key + 'isFold'] = !self[key + 'isFold'];
  // 行元素dom集合
  self[key + 'Children'] = document.getElementsByClassName(key)[0].getElementsByClassName('advanced_search_visible')[0].children[0].children[0].children;
  let firstAllSize = 0; // 首行元素size大小之和
  const widgets = self[key + 'PropsData'].widgetsList.default; // 所有的col集合
  if (widgets[0] && widgets[0].length) {
    widgets[0].forEach((item) => {
      firstAllSize += item.size;
    });
  }
  if (self[key + 'isFold'] && self[key + 'Children'] && self[key + 'Children'].length) {
    // 折叠时
    self[key + 'Children'].forEach((item, index) => {
      if (index > 0) {
        item.style.display = 'none';
      } else if (index === 0 && firstAllSize > 9 && widgets[0].length > 1) {
        // 第一行且col多于1总size大于9时，隐藏第一行最后一个col
        self[key + 'Children'][index].children[0].children[self[key + 'Children'][index].children[0].children.length - 1].style.display = 'none';
      } else if (index === 0 && !self[key + 'PropsData'].isLastLocation && firstAllSize > 9 && widgets[0].length === 1) {
        // 第一行且只有一个col，size大于9时，宽度改为3/4
        self[key + 'Children'][index].children[0].children[0].style.width = '75%';
        self[key + 'PropsData'].change = true; // 宽度改为3/4的标志
      }
    });
    self[key + 'PropsData'].rowNum = 0; // 控制按钮租出现在第一行
  } else if (!self[key + 'isFold'] && self[key + 'Children'] && self[key + 'Children'].length) {
    // 展开时
    self[key + 'Children'].forEach((item, index) => {
      if (index > 0) {
        item.style.display = '';
      } else if (index === 0) {
        // 第一行时，展示被隐藏元素
        self[key + 'Children'][index].children[0].children[self[key + 'Children'][index].children[0].children.length - 1].style.display = '';
        if (widgets[0] && widgets[0].length === 1 && self[key + 'PropsData'].change) {
          // 只有一个col时，且之前宽度是从100%变为75%的
          self[key + 'Children'][index].children[0].children[0].style.width = '100%';
          self[key + 'PropsData'].change = false;
        }
      }
    });
    if (widgets && widgets.length && (widgets[widgets.length - 1].length === 4 || self[key + 'PropsData'].isLastLocation)) {
      // 展开时，最后一行为四个col或改行col的size总和大于9时，按钮组移动到下一行中
      self[key + 'PropsData'].rowNum = widgets.length;
    } else if (widgets && widgets.length) {
      self[key + 'PropsData'].rowNum = widgets.length - 1;
    }
  }
}

export { advancedSearchNoTitleShowMorePublic };
