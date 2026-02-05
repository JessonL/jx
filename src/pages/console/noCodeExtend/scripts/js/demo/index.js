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
 * @name 格式化2
 * @description 将组件的状态设为禁用状态
 * @param filed 组件标识
 */
export function format(filed) {
  const value = this.$form(filed).getValue();
  const formatValue = dayjs(value).format('DD/MM/YYYY'); // '25/01/2019'
  this.$form(filed).setValue(formatValue);
}
