import { baseDrawer } from '../../../../../../components/JXDBaseDrawer';
import { Message } from 'element-ui';
import { NoCodeOrgEditDrawer, NoCodeAddOrEditDrawer, NoCodeStaffEditDrawer, noCodeTransferDrawer, showDrawer } from 'hussar-authorization';
import { NoCodeOrgEditDrawer as IndexNoCodeOrgEditDrawer, NoCodeAddOrEditDrawer as IndexNoCodeAddOrEditDrawer, NoCodeStaffEditDrawer as IndexNoCodeStaffEditDrawer, noCodeTransferDrawer as IndexNoCodeTransferDrawer, showDrawer as indexShowDrawer } from 'hussar-gradeadmin';

const arr = window.location.pathname.split('/');
let isConsole = true;
if (arr.indexOf('console') !== -1) {
  isConsole = true;
} else {
  isConsole = false;
}
/**
 * @name 打开抽屉
 * @description 打开组织机构新增抽屉
 */
export function openNewOrganDrawer() {
  const noAddOrgan = this._vue._props.menu.currentNodeData && this._vue._props.menu.currentNodeData.permissions && this._vue._props.menu.currentNodeData.permissions.findIndex(perm => perm.id === 'ADD' && !perm.enable) > -1;
  if (noAddOrgan) {
    Message.warning('当前组织节点暂时不可新增');
    return;
  };
  baseDrawer().show({
    component: isConsole ? NoCodeOrgEditDrawer : IndexNoCodeOrgEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: [],
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}
/**
 * @name 打开抽屉
 * @description 打开组织机构修改抽屉
 */
export function openOrganDrawer() {
  baseDrawer().show({
    component: isConsole ? NoCodeOrgEditDrawer : IndexNoCodeOrgEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'table',
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this._vue.$emit('refreshData');
      this.refresh();
    }
  });
}
/**
 * @name 删除组织
 * @description 删除组织
 */
export function delOrg() {
  if (!this.rowData || this.rowData.length <= 0) {
    Message.warning('请先选择要删除的数据');
    return;
  };
  const ids = this.rowData.map((item) => item.RECORD_ID).join(',');
  const url = 'hussarApp/formInfo/deleteBatch?appId=' + this.formData.appId + '&formId=' + this.formData.formId + '&ids=' + ids;
  this.utils.apiProxy.post(url).then((res) => {
    if (res.code === 10000) {
      Message.success(res.msg);
      this._vue.$emit('refreshData', 'add');
      this.refresh();
    } else {
      Message.error(res.msg);
    }
  });
}
/**
 * @name 打开抽屉
 * @description 打开详情抽屉
 */
export function openDetailDrawer() {
  if (isConsole) {
    showDrawer({
      props: { row: this.rowData?.[0] },
    }, { formId: this.formData.formId });
  } else {
    indexShowDrawer({
      props: { row: this.rowData?.[0] },
    }, { formId: this.formData.formId });
  }
}
/**
 * @name 用户导出
 * @description 打开用户导出弹窗
 */
export function openUserExcelExport() {
  this._vue.$emit('staffExport');
}
/**
 * @name 组织导出
 * @description 打开组织导出弹窗
 */
export function openExcelExport() {
  this._vue.$emit('orgExport');
}
/**
 * @name 导入
 * @description 打开导入弹窗
 */
export function openExcelImport() {
  this._vue.$emit('excelImport');
}
/**
 * @name 打开抽屉
 * @description 打开用户新增抽屉
 */
export function openNewUserDrawer() {
  if (this._vue._props.menu.currentNodeData.id === 11 || this._vue._props.menu.currentNodeData.id === 12) {
    Message.warning('该节点不能新增用户');
    return;
  };
  baseDrawer().show({
    component: isConsole ? NoCodeAddOrEditDrawer : IndexNoCodeAddOrEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: [],
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {},
    completeFn: () => {
      this.refresh();
    }
  });
}
/**
 * @name 打开抽屉
 * @description 打开用户修改抽屉
 */
export function openUserDrawer() {
  baseDrawer().show({
    component: isConsole ? NoCodeAddOrEditDrawer : IndexNoCodeAddOrEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {},
    completeFn: () => {
      // this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}

/**
 * @name 打开抽屉
 * @description 打开人员新增抽屉
 */
export function openNewStaffDrawer() {
  if (this._vue._props.menu.currentNodeData.id === 11 || this._vue._props.menu.currentNodeData.id === 12) {
    Message.warning('该节点不能新增人员');
    return;
  };
  baseDrawer().show({
    component: isConsole ? NoCodeStaffEditDrawer : IndexNoCodeStaffEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: [],
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {},
    completeFn: () => {
      // this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}
/**
 * @name 打开抽屉
 * @description 打开人员编辑抽屉
 */
export function openStaffDrawer() {
  baseDrawer().show({
    component: isConsole ? NoCodeStaffEditDrawer : IndexNoCodeStaffEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'table',
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {},
    completeFn: () => {
      this.refresh();
    }
  });
}
/**
 * @name 打开转移抽屉
 * @description 打开转移抽屉
 */
export function openTransferDrawer() {
  const currentRow = this.rowData[0];
  baseDrawer().show({
    component: isConsole ? noCodeTransferDrawer : IndexNoCodeTransferDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      currentRow,
    },
    width: 1200,
    withHeader: false,
    closeFn: () => {},
    completeFn: (rowObject) => {
      this._vue.$emit('saveTransfer', rowObject);
      this.refresh();
    }
  });
}

/**
 * @name 组织管理关联信息
 * @description 组织管理关联信息
 */
export function openOrganAssociations(activeTabType) {
  baseDrawer().show({
    component: isConsole ? NoCodeOrgEditDrawer : IndexNoCodeOrgEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'table',
      currentNodeData: this._vue._props.menu.currentNodeData,
      activeTabType,
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this.refresh();
    }
  });
}

/**
 * @name 用户管理关联信息
 * @description 用户管理关联信息
 */
export function openUserAssociations(activeTabType) {
  baseDrawer().show({
    component: isConsole ? NoCodeAddOrEditDrawer : IndexNoCodeAddOrEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      currentNodeData: this._vue._props.menu.currentNodeData,
      activeTabType,
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this.refresh();
    }
  });
}

/**
 * @name 人员管理关联信息
 * @description 人员管理关联信息
 */
export function openStaffAssociations(activeTabType) {
  baseDrawer().show({
    component: isConsole ? NoCodeStaffEditDrawer : IndexNoCodeStaffEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'table',
      currentNodeData: this._vue._props.menu.currentNodeData,
      activeTabType,
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this.refresh();
    }
  });
}

/**
 * @name 组织管理复制组织
 * @description 组织管理复制组织
 */
export function openDuplicateOrgan() {
  baseDrawer().show({
    component: isConsole ? NoCodeOrgEditDrawer : IndexNoCodeOrgEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'copy',
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}

/**
 * @name 人员管理复制人员
 * @description 人员管理复制人员
 */
export function openDuplicateUser() {
  baseDrawer().show({
    component: isConsole ? NoCodeStaffEditDrawer : IndexNoCodeStaffEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'copy',
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      // this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}

/**
 * @name 用户管理复制用户
 * @description 用户管理复制用户
 */
export function openDuplicateStaff() {
  baseDrawer().show({
    component: isConsole ? NoCodeAddOrEditDrawer : IndexNoCodeAddOrEditDrawer,
    dialogCustomClass: 'custom-noCode-drawer',
    size: 'large',
    componentProps: {
      rowData: this.rowData,
      type: 'copy',
      currentNodeData: this._vue._props.menu.currentNodeData
    },
    width: 800,
    withHeader: false,
    closeFn: () => {
    },
    completeFn: () => {
      // this._vue.$emit('refreshData', 'add');
      this.refresh();
    }
  });
}
