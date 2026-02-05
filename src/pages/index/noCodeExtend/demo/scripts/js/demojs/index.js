import dayjs from 'dayjs';
/**
 * @name 清空值
 * @description 清空组件的值
 * @param filed 组件标识
 */
export function clearVaL(filed) {
  this.$form(filed).setValue(null);
}

/**
 * @name 禁用组件
 * @description 将组件的状态设为禁用状态
 * @param filed 组件标识
 */
export function setDisable(filed) {
  this.$form(filed).setBehavior('DISABLED');
}

/**
 * @name 格式化日期
 * @description 将日期格式化为DD/MM/YYYY
 * @param filed 组件标识
 */
export function format(filed) {
  const value = this.$form(filed).getValue();
  const formatValue = dayjs(value).format('DD/MM/YYYY'); // '25/01/2019'
  this.$form(filed).setValue(formatValue);
}

/**
 * @name 同步本行孙表开关状态
 * @description 子表开关改变时本行孙表开关状态同步改变
 * @param event 事件参数
 */
export function assign(event) {
  // 从事件参数中获取当前行索引
  const index = event.target.childRowIndex;
  // 获取子表数据 tablebycz1vnhpv5-子表标识
  const tableData = this.$form('tablebycz1vnhpv5').getValue();
  // 遍历子表当前行中的孙表数据，tabley9p9go0xkea-孙表标识
  tableData[index].tabley9p9go0xkea.model.forEach((item) => {
    // 将孙表中的开关状态同步为当前行子表开关状态 switchsfor48cfgx-孙表中开关标识
    item.switchsfor48cfgx.model = event.target.model;
  });
}

/**
 * @name 控制请假原因显隐
 * @description 根据是否请假控制请假原因的显隐
 * @param attendance 出勤情况
 */
export function showReason(attendance) {
  if (attendance.value === '请假') {
    this.$form('textareamu8bx92f').setBehavior('NORMAL');
  } else {
    this.$form('textareamu8bx92f').setBehavior('HIDDEN');
  }
}
