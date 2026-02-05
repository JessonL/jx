import { hussarRequest, caching, hussarAxiosRequestUtils } from 'hussar-base';
// 获取自定义配置
export function download({ fileId }) {
  return hussarRequest.download('/attachment/fileDownload?fileId=' + fileId, { fileId });
}
// 保存自定义配置
export function uploadfilewithdrag(postFile, onProgress = () => {}) {
  return hussarRequest.postFileProgress('/attachment/uploadfilewithdrag', postFile, onProgress);
}
// 自定义配置排序
export function uploadFilesQuery(data) {
  return hussarRequest.get('/attachment/uploadFilesQuery', data);
}
// 获取用户id
export function getUserId() {
  return caching.session.get(process.env.VUE_APP_USERID);
}
// 获取用户名称
export function getUserName() {
  return caching.session.get(process.env.VUE_APP_USERNAME);
}
// 获取服务器文件上传最大限制
export function getMaxFileSize() {
  return caching.local.get('maxFileSize');
}

// 字段批量下载
export const exportFieldFile = async (params, type) => {
  return await hussarAxiosRequestUtils.postAction('/hussarApp/attachment/batchDownload', params);
};

// 字段批量下载task Id
export const getExportFileTaskId = async (taskId) => {
  try {
    const result = await hussarAxiosRequestUtils.getAction(`/hussarApp/attachment/batchDownload/taskDetail?taskId=${taskId}`);
    return result.data;
  } catch (error) {}
};

// 字段批量下载
export const downloadExportFile = async (fileId) => {
  return await hussarAxiosRequestUtils.download(`/attachment/fileDownload?fileId=${fileId}`);
};

// uploadEcho 图片或视频回显
export const uploadEcho = async (url, params) => {
  return await hussarAxiosRequestUtils.getImg(url, params);
};
