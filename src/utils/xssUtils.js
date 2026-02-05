import { hussarXssUtils } from 'hussar-base';

// 初始化xssUtils工具里
hussarXssUtils.initXssUtils();

export function $xss(html) {
  return hussarXssUtils.$xss(html);
}
