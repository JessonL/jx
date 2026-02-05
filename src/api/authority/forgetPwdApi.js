// 忘记密码
export const ForgetPwdApi = {
  getQues: '/getBackPwdFront/getQues', // 获取用户的密保
  getQuesByKaptcha: '/getBackPwdFront/getQuesByKaptcha', // 获取用户的密保
  checkAnswer: '/getBackPwdFront/validateKey', // 验证用户的密保
  resetPwd: '/getBackPwdFront/setNewPwd',
  hasSetSecret: '/security/forgetPwd/hasSet', // 判断当前用户是否设置了密保
  setSecret: '/userFront/setGetBackPwd' // 当前用户设置密保
};

// 切换组织岗位
export const orgPostApi = {
  getInformation: '/frontLogin/getLoginUserInfo', // 获取用户信息
  getUserOrganPostList: '/hussarBase/authorization/permit/identity/getUserOrganPostList', // 获取用户组织岗位列表
  switchUserIdentity: '/hussarBase/authorization/permit/identity/switchUserIdentity', // 切换组织岗位
  getUserAccountList: '/hussarBase/authorization/permit/user/getUserAccountList', // 获取可切换的账号列表
  switchUserAccount: '/hussarBase/authorization/permit/user//switchUserAccount', // 切换的账号
  switchUserFlag: '/hussarBase/authorization/permit/user/switchUserFlag', // 切换的账号
};
