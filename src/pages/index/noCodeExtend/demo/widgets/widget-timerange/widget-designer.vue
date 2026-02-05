<script lang="jsx">
import { defineComponent, computed, inject } from "vue";
import { safeParseJson } from "@hussar/toolbox";
import ITimeRange from "./components/ITimeRange.vue";

export default defineComponent({
  props: {
    widget: {
      type: Object,
      default: () => ({}),
    },
  },
  setup(props) {
    const extProps = computed(() => {
      return safeParseJson(props.widget.props.extProps, {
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
    return {
      format,
      separator,
    };
  },
  render() {
    return <ITimeRange format={this.format} separator={this.separator} />;
  },
});
</script>
