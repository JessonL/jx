import { hussarRequest } from 'hussar-base';

export function getDataSetViews(data) {
  return hussarRequest.postJson('/formdesign/dataset/publishViewData', data);
}

export function getDataSetViewsScatterMap(data) {
  return hussarRequest.postJson('/formdesign/dataset/viewScatterMapDataSet', data);
}

export function getGaugeDataSetViews(data) {
  return hussarRequest.postJson('/formdesign/dataset/viewGaugeDataSet', data);
}
