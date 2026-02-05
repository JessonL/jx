import { baseDialog } from '../../../../../../components/JXDBaseDialog';
import { OrderTreeDialog } from 'hussar-authorization';
import { OrderTreeDialog as IndexOrderTreeDialog } from 'hussar-gradeadmin';
import { MaintainApi } from '../../../../api/nocode/organMaintainController';

const arr = window.location.pathname.split('/');
let isConsole = true;
if (arr.indexOf('console') !== -1) {
  isConsole = true;
} else {
  isConsole = false;
}

/**
 * @name 排序弹窗
 * @description 排序弹窗
 * @param 排序类型
 */
export async function openOrganDrawer(type) {
  const id = this._vue._props.defaultFilters[0].val;
  const defaultProps = {
    children: 'children',
    label: 'label',
    isLeaf: (data) => {
      if (data.hasChildren) {
        return false;
      }
      return true;
    }
  };
  let url = '';
  const data = {};
  let sortDialogClass = 'custom-dialog btn-dialog';
  if (!isConsole) {
    sortDialogClass = 'custom-dialog btn-dialog grade-dialog';
  }
  switch (type) {
    case 'staff':
      url = MaintainApi.getOrderUnifyStaffTree;
      data.struId = id;
      break;
    case 'user':
      url = MaintainApi.getOrderUserTree;
      data.parentId = id;
      break;
    default:
      url = MaintainApi.getOrderOrganTree;
      data.parentId = id;
      break;
  }
  let treeData = [];
  this.utils.apiProxy.get(url, data).then((res) => {
    if (res.code === 10000) {
      if (type === 'staff') {
        treeData = res.data.simpleStaffVos;
        defaultProps.label = 'name';
      } else {
        treeData = res.data;
      }
      // 打开排序弹窗
      baseDialog().show({
        title: '排序',
        component: isConsole ? OrderTreeDialog : IndexOrderTreeDialog,
        componentProps: {
          defaultProps,
          treeData,
        },
        dialogClass: sortDialogClass,
        width: '460px',
        closeFn: () => {
        },
        completeFn: (data) => {
          // 调用页面完成排序方法
          this._vue.$emit('emitCloseOrder', data);
          this.refresh();
        }
      });
    }
  });
}

