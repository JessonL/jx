import Vue from 'vue';
import axios from 'axios';
function dyImportGeoJson(file) {
  //  return import(`@hussar/assets/json/geoJSON/${file}.json`);
  const staticService = process.env.VUE_APP_STATIC_JSON_BACK_PATH || '';
  return axios({ method: 'get', url: `${staticService}/json/geoJSON/${file}.json` }).then((res) => res.data);
}
Vue.prototype.dyImportGeoJson = dyImportGeoJson;
