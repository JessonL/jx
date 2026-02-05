import { setCustomResponseCodeHandler } from 'hussar-base';
import Message from './message';

function loginRedirect(message) {
  // Message.warning({ message });
  const protocol = location.protocol;
  const host = location.host;
  const redirect = `${protocol}//${host}/console/index.html#/login`;
  window.open(redirect, 'formdesign-login');
}
function redirectAuth(message) {
  // Message.warning({ message });
  const protocol = location.protocol;
  const host = location.host;
  const redirect = `${protocol}//${host}/console/index.html#/423`;
  window.open(redirect, 'formdesign-auth');
}

// 注册自定义响应码的响应处理器
[4100, 4101, 4103].forEach((code) => {
  setCustomResponseCodeHandler(code, (response) => {
    loginRedirect();
  });
});
[423].forEach((code) => {
  setCustomResponseCodeHandler(code, (response) => {
    redirectAuth();
  });
});
