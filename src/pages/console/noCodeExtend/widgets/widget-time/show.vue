<script>
import { defineComponent, computed } from 'vue';

export default defineComponent({
  name: `JXDExtWidgeTimetShow`,
  props: {
    schema: {
      type: Object,
      default: () => ({}),
    },
    record: {
      type: Object,
      default: () => ({}),
    },
  },
  setup(props, ctx) {
    const showValue = computed(() => {
      const val = props.record[props.schema.name];
      if (val) {
        return val;
      }
      return '';
    });

    return {
      showValue,
    };
  },
  render() {
    if (!this.showValue) {
      return <span>--</span>;
    }
    return (
      <span data-tippy-content={this.showValue}>{this.showValue || '--'}</span>
    );
  },
});
</script>
