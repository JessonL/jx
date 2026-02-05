
/**
 * @name 导入
 * @description 导入
 */
export function openImportRecords() {
  // 打开排序弹窗
  this._vue.$emit('importRecordDialog');
}

/**
 * @name 导出
 * @description 导出
 */
export function openExportRecords() {
  // 打开排序弹窗
  this._vue.$emit('importRecordDialog');
}

