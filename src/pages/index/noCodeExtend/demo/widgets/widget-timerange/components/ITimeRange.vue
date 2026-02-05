<script lang="jsx">
import { defineComponent, ref, computed } from "vue";

export default defineComponent({
  name: "ITimeRange",
  props: {
    separator: {
      type: String,
      default: "~",
    },
    format: {
      type: String,
      default: "HH:mm",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    clearable: {
      type: Boolean,
      default: true,
    },
    value: {
      type: Array,
      default: () => [],
    },
  },
  setup(props, ctx) {
    // const value = ref(['2024-01-01 00:00:00', '2024-01-01 00:00:00'])
    const model = computed({
      get() {
        return props.value;
      },
      set(val) {
        ctx.emit("input", val);
        // value.value = val;
        console.log("i-time-range ", val);
      },
    });
    return {
      model,
    };
  },
  render() {
    return (
      <ElTimePicker
        class="i-time-range"
        is-range
        v-model={this.model}
        range-separator={this.separator}
        size="small"
        value-format="yyyy-MM-dd HH:mm:ss"
        format={this.format}
        start-placeholder={this.disabled ? "" : "开始时间"}
        end-placeholder={this.disabled ? "" : "结束时间"}
        disabled={this.disabled}
        clearable={this.clearable}
      ></ElTimePicker>
    );
  },
});
</script>
<style lang="scss">
@import "../assets/index.scss";
</style>
