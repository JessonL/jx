import { hussarAxiosRequestUtils } from 'hussar-base';

export const getTableDataView = async (appId, formId) => {
  const result = await hussarAxiosRequestUtils.getAction('/hussarApp/formInfo/getView', {
    appId,
    formId
  });
  return result.data;
};
