<script lang="jsx">
import { defineComponent, computed, ref } from 'vue';
import { safeParseJson } from '@hussar/toolbox';
import ITime from './components/ITime.vue';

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
        format: 'HH:mm:ss'
      });
    });

    const format = computed(() => {
      return extProps.value.format || 'HH:mm:ss';
    });

    return {
      format,
    };
  },
  render() {
    return <ITime format={this.format}/>;
  },
});
</script>
