// 忘记密码
export const workFlowApi = {
  // 带节点的选择参与者页面
  queryNodeAssigneeAndDept: '/bpmPublic/publicProcess/queryNodeAssigneeAndDept', // 模糊查询树的下拉
  queryNextNode: '/bpmPublic/publicProcess/queryNextNode',
  queryNextUserTask: '/bpmPublic/publicProcess/queryNextUserTask',
  queryNextUserTaskWithLineCondition: '/bpmPublic/publicProcess/queryNextUserTaskWithLineCondition',
  queryNextAssigneeByTaskIdAndNodeId: '/bpmPublic/publicProcess/queryNextAssigneeByTaskIdAndNodeId', // 节点切换
  queryNextNodeAssigneeByTaskIdAndNodeId: '/bpmPublic/publicProcess/queryNextNodeAssigneeByTaskIdAndNodeId', // 节点切换
  dept: '/bpmPublic/publicProcess/dept', // 懒加载树数据
  queryNodeAssigneeListByPage: '/bpmPublic/publicProcess/queryNodeAssigneeListByPage', // 获取table数据
  queryNextNodeAssigneeListByPage: '/bpmPublic/publicProcess/queryNextNodeAssigneeListByPage', // 获取table数据
  queryDeptTreeByChildren: '/bpmPublic/publicProcess/queryDeptTreeByChildren', // 获取树组件数据
  // 选择转办人页面
  queryUserTree: '/bpmPublic/publicProcess/queryUserTree', // 模糊查询树的下拉
  queryUserTreeForAct: '/bpmPublic/publicProcess/queryUserTreeForAct',
  queryUserListByPage: '/bpmPublic/publicProcess/queryUserListByPage', // 获取table数据
  queryUserListByPageForAct: '/bpmPublic/publicProcess/queryUserListByPageForAct',
  // 追加节点页面
  addCustomNode: '/bpmPublic/publicProcess/addCustomNode', // 调用追加节点方法
  // 自由驳回页面
  queryRejectNode: '/bpmPublic/publicProcess/queryRejectNode', // 获取驳回任意节点列表数据
  saveOrUpdate: '/bpmPublic/customComment/saveOrUpdate', // 获取快捷意见数据
  delete: '/bpmPublic/customComment/delete', // 删除自定义意见
  queryByPage: '/bpmPublic/customComment/queryByPage',
  createAssistTask: '/bpmPublic/publicProcess/createAssistTask', // 发起协办
  createCountersignTask: '/bpmPublic/publicProcess/multiInstanceAddAssignee', // 加签
  completeAssistTask: '/bpmPublic/publicProcess/completeAssistTask', // 协办办理
  ccTask: '/bpmPublic/publicProcess/ccTask' // 发起协办
};
