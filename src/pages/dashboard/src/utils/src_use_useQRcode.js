import QRCode from 'qrcode';
import { onMounted, ref, computed, watch, unref, isRef, isReactive, watchEffect } from 'vue';
import { useTippy } from '@hussar/components';
import 'tippy.js/themes/light.css';
const KEY_QRCODE_TEXT_TYPE = {
  TOP: 'top',
  BOTTOM: 'bottom',
};
/**
 * @typedef {Object} QRcodeOptions 二维码配置
 * @property {string} fileName 文件名称
 * @property {'bottom'|'top'} position 二维码文字位置
 * @property {boolean} download 是否显示下载按钮
 * @property {Object} tippyConfig tippy配置
 * @property {Object} QRcodeConfig 二维码配置
 */
/**
 *
 * @param {Element} target 二维码容器
 * @param {string} url 二维码内容
 * @param {QRcodeOptions} options
 */
export const useQRcode = (
  target,
  url,
  options = {
    position: KEY_QRCODE_TEXT_TYPE.TOP,
    tippyConfig: {},
    QRcodeConfig: {},
    fileName: '二维码',
    download: true,
  }
) => {
  console.log(target, 'target');

  if (!target) {
    console.error('二维码容器不能为空');
    return;
  }

  if (!url) {
    console.error('二维码内容不能为空');
    return;
  }

  if (!isRef(url)) {
    console.error('二维码内容必须是响应式对象,否则更新二维码内容无效');
    return;
  }
  const QRcodeRef = ref('');
  /**
   * tippy 展示内容
   */
  const tippyContent = computed(() => {
    return `<div>
    <div class='content'>
    ${options.position === KEY_QRCODE_TEXT_TYPE.TOP ? `<div class='QRcode-description' style="margin-bottom:8px;">扫描二维码分享链接</div>` : ``}
    <img src="${QRcodeRef.value}" style="width:108px;height:108px" />
    ${options.position === KEY_QRCODE_TEXT_TYPE.BOTTOM ? `<div  class='QRcode-description' style="margin-top:0px;">扫描二维码分享链接</div>` : ``}
    ${
      options.download
        ? `<div class='download' class='download'>
        <a download="${options.fileName}.png" href="${QRcodeRef.value}" class='download-text'>点击下载</a>
          </div>`
        : ``
    }
    <style>
    .content{
      padding:11px 7px;
    }
    .QRcode-description{
      color: #999999;
      text-align: center;
      font-weight: 400;
      font-size:12px;
    }
    .download{
      text-align:center;
      margin-top:4px;
    }
    .download-text{
      color: #348FE0;
      font-size: 12px;
      text-align: center;
      cursor:pointer;
      text-decoration:none;
    }
    </style>
  </div>`;
  });

  const tippy = useTippy(target, {
    content: tippyContent,
    placement: 'bottom',
    theme: 'j-light',
    arrow: false,
    allowHTML: true,
    animation: 'scale',
    duration: 200,
    offset: [70, 0],
    trigger: 'click',
    ...options.tippyConfig,
  });

  /**
   *
   * @param {string} generateUrl 生成二维码的内容
   */
  const generateQRcode = async (generateUrl) => {
    //未传递二维码生成内容
    if (!generateUrl) return;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('id', 'QRcode');
    const QRcodeBase64 = await QRCode.toDataURL(canvas, generateUrl, {
      width: 108,
      errorCorrectionLevel: 'H',
      margin: 0,
      ...options.QRcodeConfig,
    });
    QRcodeRef.value = QRcodeBase64;
  };

  watch(
    () => url,
    async () => {
      await generateQRcode(unref(url));
    },
    {
      deep: true,
    }
  );

  watch(
    () => target.value,
    async () => {
      console.log(target, 'target');
      tippy.mount();
      await generateQRcode(unref(url));
    }
  );
};
