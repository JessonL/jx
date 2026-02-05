import { hussarRequest, } from 'hussar-base';
// 保存视图
export function saveView(view) {
  return hussarRequest.postJson('hussarBase/view/saveViewReturnId', view);
}
// 复制视图
export function copyView(view) {
  return hussarRequest.postJson('hussarBase/view/copy_view', view);
}
// 获取全部视图数据
export function getViews(data) {
  return hussarRequest.get('hussarBase/view/get', data);
}
// 更新全部视图排序，显隐
export function updateViewsOrder(data) {
  return hussarRequest.postJson('hussarBase/view/updateViewOrder', data);
}
// 更新视图
export function updateView(data) {
  return hussarRequest.postJson('hussarBase/view/updateView', data);
}
// 删除视图
export function delView({ id }) {
  return hussarRequest.get('hussarBase/view/deleteById', {
    viewId: id
  });
}

