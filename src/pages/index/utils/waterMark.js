import * as _ from 'lodash';
import { caching } from 'hussar-base';
import { setGlobalWaterMark } from '@hussar/components';
import { getWatermark, getCurrentUserInfo } from '@hussar/app-core-share';

export const setWatermark = (appId, area) => {
  const token = process.env.NODE_ENV === 'production' ? caching.local.get(window.tokenName) : caching.cookies.getItem(window.tokenName);
  if (token && appId) {
    getWatermark(appId)
      .then((res) => {
        // 判断是否展示应用水印
        if (res.code === 10000 && res.data.appWatermark) {
          // 水印配置
          const config = {
            content: [],
            textTop: 100,
            height: 200,
            width: 200,
            color: 'rgba(0,0,0,0.2)',
            alpha: 0.5,
            font: '14px 微软雅黑',
            space: 20,
            textAlign: 'left',
            textBaseline: 'middle',
            rotate: -20,
          };
          // 获取当前用户信息
          getCurrentUserInfo()
            .then((res) => {
              if (res.code === 10000) {
                const userInfo = res.data[0];
                // 获取邮箱前缀
                const email = !_.isEmpty(userInfo.eMail) ? userInfo.eMail.substring(0, userInfo.eMail.indexOf('@')) : '';
                config.content = [userInfo.userName, !_.isEmpty(userInfo.mobile) ? userInfo.mobile.substr(-4) : email];
                // 设置水印
                setGlobalWaterMark(config, 'hwm', area);
              }
            })
            .catch(() => { });
        }
      })
      .catch(() => { });
  } else {
    setGlobalWaterMark({}, 'hwm', area);
  }
};
