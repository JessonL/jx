/**
 * 自定义xss白名单
 * 如需使用，请将此文件引入到 hussar-front/src/utils/xssUtils.js,并修改 hussarXssUtils.initXssUtils(xssConfig)
 * 注意：传入了自定义配置的话使用自己配置的，没有配置的话使用xss默认的
 * @type {{whiteList: {p: string[], a: string[], span: string[]}}}
 */
const xssConfig={
  whiteList: {
    span: ["class"],
    p:["class"],
    a: ["href", "title", "target"]
  },
}

module.exports = xssConfig
