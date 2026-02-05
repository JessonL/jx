<template>
  <iframe
    ref="ifr"
    class="i-weather-frame"
    :srcdoc="srcdoc"
    :style="{ height: height + 'px' }"
  ></iframe>
</template>
<script>
import {
  defineComponent,
  computed,
  ref,
  onBeforeUnmount,
  onMounted,
} from "vue";

export default defineComponent({
  name: "IWeather",
  props: {
    weatherType: {
      type: [String, Number],
      default: 2,
    },
  },
  setup(props) {
    const ifr = ref(null);
    const sid = ref(null);

    const weather1 = `<div id="ww_84e110790598c" v='1.3' loc='auto' a='{"t":"horizontal","lang":"zh","sl_lpl":1,"ids":[],"font":"Arial","sl_ics":"one_a","sl_sot":"celsius","cl_bkg":"image","cl_font":"#FFFFFF","cl_cloud":"#FFFFFF","cl_persp":"#81D4FA","cl_sun":"#FFC107","cl_moon":"#FFC107","cl_thund":"#FF5722"}'><a href="https://weatherwidget.org/zh/" id="ww_84e110790598c_u" target="_blank">天气插件</a></div><script async src="https://app2.weatherwidget.org/js/?id=ww_84e110790598c"><\/script>`;
    const weather2 = `<div id="ww_42225853b3a2b" v='1.3' loc='auto' a='{"t":"responsive","lang":"zh","sl_lpl":1,"ids":[],"font":"Arial","sl_ics":"one_a","sl_sot":"celsius","cl_bkg":"image","cl_font":"#FFFFFF","cl_cloud":"#FFFFFF","cl_persp":"#81D4FA","cl_sun":"#FFC107","cl_moon":"#FFC107","cl_thund":"#FF5722"}'><a href="https://weatherwidget.org/zh/" id="ww_42225853b3a2b_u" target="_blank">天气插件</a></div><script async src="https://app2.weatherwidget.org/js/?id=ww_42225853b3a2b"><\/script>`;
    const weather3 = `<div id="ww_792dcff27e2be" v='1.3' loc='auto' a='{"t":"ticker","lang":"zh","sl_lpl":1,"ids":[],"font":"Arial","sl_ics":"one_a","sl_sot":"celsius","cl_bkg":"image","cl_font":"#FFFFFF","cl_cloud":"#FFFFFF","cl_persp":"#81D4FA","cl_sun":"#FFC107","cl_moon":"#FFC107","cl_thund":"#FF5722"}'><a href="https://weatherwidget.org/zh/" id="ww_792dcff27e2be_u" target="_blank">天气插件</a></div><script async src="https://app2.weatherwidget.org/js/?id=ww_792dcff27e2be"><\/script>`;
    let weather;
    if (Number(props.weatherType) === 2) {
      weather = weather2;
    } else if (Number(props.weatherType) === 3) {
      weather = weather3;
    } else {
      weather = weather1;
    }

    const height = ref(40);

    onMounted(() => {
      sid.value = setInterval(() => {
        try {
          const bHeight = ifr.value.contentWindow.document.body.scrollHeight;
          height.value = bHeight;
        } catch (ctx) {
        }
      }, 500);
    });

    onBeforeUnmount(() => {
      sid.value && clearInterval(sid.value);
    });

    return {
      ifr,
      height,
      srcdoc: `
        <html>
          <head>
            <style>
              html,body {
                padding: 0;
                margin: 0;
              }
            </style>
          </head>
          <body>
            ${weather}
            </body>
        </html>
      `,
    };
  },
});
</script>

<style lang="scss">
.i-weather-frame {
  border: 0;
  width: 100%;
  // min-height: 220px;
  // overflow: hidden;
  // height: 220px;
}
</style>
