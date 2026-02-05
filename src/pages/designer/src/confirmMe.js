import ElementUI from 'element-ui';

export default function (confirmText, title = '提示', { showClose = true, distinguishCancelAndClose = false, confirmButtonText = '确认', showCancelButton = true, cancelButtonText = '取消', type = 'warning', iconClass = 'ele-warning-confirm', customClass = 'jxd-el-message-box' }) {
  // confirmText = ['此操作将清空当前画布，是否继续？', '当前画布内容将全部被删除。'];
  const newDatas = [];
  const h = this.$createElement;
  if (confirmText instanceof Array) {
    confirmText.forEach((item) => {
      newDatas.push(h('p', null, item));
    });
  } else {
    newDatas.push(h('p', null, confirmText));
  }
  return ElementUI.MessageBox.confirm(title, title, {
    message: h('div', null, newDatas),
    distinguishCancelAndClose,
    showClose,
    confirmButtonText,
    showCancelButton,
    cancelButtonText,
    closeOnClickModal: false,
    type,
    iconClass,
    customClass,
  });
}
