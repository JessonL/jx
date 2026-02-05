<script>
import dayjs from "dayjs";
import { defineComponent, computed } from "vue";
import { safeParseJson } from "@hussar/toolbox";

export default defineComponent({
  name: `JXDExtWidgeTimetRangeShow`,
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
    const extProps = computed(() => {
      return safeParseJson(props.schema.props.extProps, {
        format: "HH:mm",
        separator: "~",
      });
    });

    const format = computed(() => {
      return extProps.value.format || "HH:mm";
    });

    const separator = computed(() => {
      return extProps.value.separator || "~";
    });

    const showValue = computed(() => {
      const val = props.record[props.schema.name];
      const arr = safeParseJson(val, "");
      if (arr.length) {
        const dateStr = dayjs().format("YYYY-MM-DD");
        return arr
          .map((s) => {
            return dayjs(`${dateStr} ${s}`, `YYYY-MM-DD HH:mm:ss`).format(
              format.value
            );
          })
          .join(` ${separator.value} `);
      }
      return "";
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
      <span data-tippy-content={this.showValue}>{this.showValue || "--"}</span>
    );
  },
});
</script>
