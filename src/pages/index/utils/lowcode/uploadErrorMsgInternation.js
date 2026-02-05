/**
 * 国际化处理后台返回的提示语 适用于上传文件类组件 如：附件上传、单文件、多文件等
 * @param errorMsg 后台返回的提示语 目前是中文的 因为后台这个包属于技术组件包 比平台包更底层 不好直接调用平台国际化方法 所以前端特殊处理下
 * @returns 国际化后的提示信息
 */
export function uploadErrorMsgInternation(errorMsg) {
  if (errorMsg) {
    // 判断是哪种报错，因为后台没有用code区分报错类型，所以前台只能基于错误提示信息去做判断
    let newErrorMsg = errorMsg;
    const tfttcbuinc = {
      langKey: 'vfg.tfttcbuinc',
      langText_zh: '未配置支持上传的文件类型'
    };
    const tftvfbtfsi = {
      langKey: 'vfg.tftvfbtfsi',
      langText_zh: '文件类型校验失败，文件后缀名为：'
    };
    const aft = {
      langKey: 'vfg.aft',
      langText_zh: ' 文件实际类型：'
    };
    const tufbtftvfp = {
      langKey: 'vfg.tufbtftvfp',
      langText_zh: '上传失败,文件类型校验失败'
    };
    const ftutfttofcbu = {
      langKey: 'vfg.ftutfttofcbu',
      langText_zh: '上传失败,不支持上传该类型文件'
    };
    switch (errorMsg) {
      case tfttcbuinc.langText_zh:
        newErrorMsg = hussar_t({ key: tfttcbuinc.langKey, fallbackStr: tfttcbuinc.langText_zh });
        break;
      default:
        // 判断是否为拼接
        if (newErrorMsg.indexOf(tufbtftvfp.langText_zh) !== -1) {
          newErrorMsg = newErrorMsg
            .replace(tufbtftvfp.langText_zh, hussar_t({ key: tufbtftvfp.langKey, fallbackStr: tufbtftvfp.langText_zh }));
        } else if (newErrorMsg.indexOf(ftutfttofcbu.langText_zh) !== -1) {
          newErrorMsg = newErrorMsg
            .replace(ftutfttofcbu.langText_zh, hussar_t({ key: ftutfttofcbu.langKey, fallbackStr: ftutfttofcbu.langText_zh }));
        } else if (newErrorMsg.indexOf(tftvfbtfsi.langText_zh) !== -1 && newErrorMsg.indexOf(aft.langText_zh) !== -1) {
          newErrorMsg = newErrorMsg
            .replace(tftvfbtfsi.langText_zh, hussar_t({ key: tftvfbtfsi.langKey, fallbackStr: tftvfbtfsi.langText_zh }))
            .replace(aft.langText_zh, hussar_t({ key: aft.langKey, fallbackStr: aft.langText_zh }));
        }
        break;
    }
    return newErrorMsg;
  }
}
