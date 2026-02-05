import '@/utils/environmentSetup';
window.encryptUrlQuery = process.env.VUE_APP_ENABLE_ENCRYPT_INDEX_ROUTE_RQUERY === 'yes';
