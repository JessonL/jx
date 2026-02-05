/**
 * @name 用户密集显隐
 * @description 用户密集显隐
 */
export function setBehavior() {
  const url = '/public_release/hussarNoCode/sysConfiguration/configList';
  const params = { sysBaseConfigId: '1141' };
  this.utils.apiProxy.get(url, params).then((res) => {
    if (res.code === 10000) {
      const value = res.data?.[0]?.configValue === '3' || false;
      if (!value) {
        this.$form('SECURITY_LEVEL').setBehavior('HIDDEN');
      }
    }
  });
}

