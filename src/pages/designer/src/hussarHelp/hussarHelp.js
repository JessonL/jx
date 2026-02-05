/* eslint-disable */
const helpAddress = {
  // v9.2.0版本
  // 帮助中心首页
  'helpCenter': 'http://help.nocode.jxdinfo.com/help/',
  // 公式编辑首页
  'functionHome': 'http://help.nocode.jxdinfo.com/help/ldm-d580c7f802a54f318aa0220295768476.jhtml',
  // 逻辑函数
  'logical': 'http://help.nocode.jxdinfo.com/help/ldm-4f5766485eaa4b96be1d466df769d329.jhtml',
  // 文本函数
  'text': 'http://help.nocode.jxdinfo.com/help/ldm-4393a6f0e28640e6bfc7717b6c347643.jhtml',
  // 数字函数
  'math': 'http://help.nocode.jxdinfo.com/help/ldm-630f17df5c094cc0818ba044edbffaf3.jhtml',
  // 日期函数
  'date-time': 'http://help.nocode.jxdinfo.com/help/ldm-790c039312e441a4a5a4a0c7c36aefb2.jhtml',
  // 统计函数
  'statistical': 'http://help.nocode.jxdinfo.com/help/ldm-e92ad86afb2547f0b0504306131ca5bd.jhtml',
  // 高级函数
  'advance': 'http://help.nocode.jxdinfo.com/help/ldm-578fbf3b957f439b965838f4beb4b766.jhtml',
  // 组件
  'module': 'http://help.nocode.jxdinfo.com/help/ldm-40cefbc056d541ed8da5a7dd4477211c.jhtml',
};

// 根据key值查找地址
export function getAddress(type) {
  return helpAddress[type];
}
