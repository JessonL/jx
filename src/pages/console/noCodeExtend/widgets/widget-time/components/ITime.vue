<script lang="jsx">
import { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'ITime',
  props: {
    format: {
      type: String,
      default: 'HH:mm:ss',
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
      type: String,
      default: '',
    },
  },
  setup(props, ctx) {
    const model = computed({
      get() {
        return props.value;
      },
      set(val) {
        ctx.emit('input', val);
      },
    });
    return {
      model,
    };
  },
  render() {
    return (
      <ElTimePicker
        class='i-time'
        v-model={this.model}
        size='small'
        value-format={this.format}
        placeholder='HH:MM:SS'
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
