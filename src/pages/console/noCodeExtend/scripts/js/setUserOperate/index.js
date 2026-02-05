import { userManagerApi } from '../../../../api/nocode/userController';
import { hussar_t } from 'hussar-i18n';
import { noCodeActiveDrawer } from 'hussar-authorization';
import { noCodeActiveDrawer as IndexnoCodeActiveDrawer } from 'hussar-gradeadmin';
import { baseDialog } from '../../../../../../components/JXDBaseDialog';

const arr = window.location.pathname.split('/');
let isConsole = true;
if (arr.indexOf('console') !== -1) {
  isConsole = true;
} else {
  isConsole = false;
}
/**
 * @name 用户注销
 * @description 用户注销
 */
export function setLogout() {
  const vue = this._vue;
  vue.$confirm(
    hussar_t({ key: 'userManage.deleteNotice', fallbackStr: '确定要注销该用户吗？' }),
    hussar_t({ key: 'common.notice', fallbackStr: '提示' }),
    {
      confirmButtonText: hussar_t({ key: 'common.confirm', fallbackStr: '确定' }),
      cancelButtonText: hussar_t({ key: 'common.cancel', fallbackStr: '取消' }),
      cancelButtonClass: 'dialog-cancel',
      confirmButtonClass: 'dialog-save',
      closeOnClickModal: false,
      customClass: 'lcdp-message',
      showClose: false,
      type: 'warning'
    }
  ).then(() => {
    const currentRowId = this.rowData[0].RECORD_ID;
    this.utils.apiProxy.post(userManagerApi.logout, currentRowId, false).then((res) => {
      if (res.code === 10000) {
        vue.$message.success(res.msg);
        this.refresh();
      }
    });
  });
}

/**
 * @name 用户休眠
 * @description 用户休眠
 */
export function setDormancy() {
  const vue = this._vue;
  const currentRowId = this.rowData[0].RECORD_ID;
  this.utils.apiProxy.post(userManagerApi.dormancyUser, currentRowId).then((res) => {
    if (res.code === 10000) {
      vue.$message.success(res.msg);
      vue.$emit('searchList');
      this.refresh();
    }
  });
}

/**
 * @name 激活用户
 * @description 激活用户
 */
export function setActivation() {
  const vue = this._vue;
  const currentRow = this.rowData[0];
  if (currentRow.TYPE_PROPERTY === '1') { // 长期用户
    this.utils.apiProxy.post(userManagerApi.noCodeActivateUser, currentRow.RECORD_ID).then((res) => {
      if (res.code === 10000) {
        vue.$message.success(res.msg);
        vue.$emit('searchList');
        this.refresh();
      }
    });
  } else { // 临时用户
    // 走弹窗
    baseDialog().show({
      title: '激活临时账号',
      component: isConsole ? noCodeActiveDrawer : IndexnoCodeActiveDrawer,
      componentProps: {
        currentRow,
      },
      dialogClass: `custom-dialog lcdp-dialog ${isConsole ? '' : 'custom-jxdn-active-dialog'}`,
      width: '460px',
      closeFn: () => {
      },
      completeFn: () => {
        vue.$emit('searchList');
        this.refresh();
      }
    });
  }
}
