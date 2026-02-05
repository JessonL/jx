import { caching } from 'hussar-base';

const appId = new URLSearchParams(window.location.search).get('appId');
caching.session.set('appId', appId);

const formId = new URLSearchParams(window.location.search).get('formId');
sessionStorage.setItem('formId', formId);

const formType = new URLSearchParams(window.location.search).get('formType');
sessionStorage.setItem('formType', formType ?? 0);
