<template>
  <IWeather :weatherType="weatherType" :key="weatherType" />
</template>
<script>
import { computed, onBeforeUnmount } from "vue";
import IWeather from "./components/IWeather.vue";
import { onChartChange } from '@hussar/board-common';

export default {
  name: "JXDExtWeather",
  components: {
    IWeather,
  },
  props: {
    widget: {
      type: Object,
      default: () => {},
    },
    board: {
      type: Object,
      default: () => {},
    },
  },
  setup(props) {
   
    const weatherType = computed({
      get () {
        let type = 2;
        try {
          if (props.widget.props.extProps) {
            type = JSON.parse(props.widget.props.extProps).type;
          }
        } catch (e) {}
        return type;
      },
      set (val) {
        props.widget.props.extProps = JSON.stringify({type: val}, null, 2)
      }
    });

    const subscription = onChartChange(props, 'typeChange').subscribe((data) => {
      weatherType.value = data.message;
    });

    onBeforeUnmount(() => {
      // 取消订阅
      subscription.unsubscribe();
    });
    return {
      weatherType,
    };
  },
}
</script>
