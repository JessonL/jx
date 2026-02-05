<script>
import { defineComponent, computed } from 'vue';
import { safeParseJson } from '@hussar/toolbox';
import ITime from './components/ITime.vue';
import {
  KEY_FORM_ACTION,
  widgetPropTypes,
  emitWidgetChange,
} from '@hussar/app-core-share';

export default defineComponent({
  name: 'JXDExtTtime',
  props: {
    ...widgetPropTypes,
  },
  setup(props, ctx) {
    const model = computed({
      set(val) {
        ctx.emit('input', val);
        emitWidgetChange(props, val);
      },
      get() {
        return props.value;
      },
    });

    const extProps = computed(() => {
      return safeParseJson(props.schema.props.extProps, {
        format: 'HH:mm:ss',
      });
    });

    const format = computed(() => {
      return extProps.value.format || 'HH:mm:ss';
    });

    const showValue = computed(() => {
      const val = props.value;
      if (val) {
        return val;
      }
      return '';
    });

    return {
      model,
      showValue,
      format,
    };
  },
  render() {
    if (this.action === KEY_FORM_ACTION.INFO) {
      return (
        <div
          class={[
            'jxdn-form-item-info',
            { 'jxdn-form-item-info--empty': !this.showValue },
          ]}
        >
          {this.showValue || '--'}
        </div>
      );
    }
    return (
      <ITime
        v-model={this.model}
        disabled={this.disabled}
        clearable={this.schema.props.isClearable}
        form={this.format}
      />
    );
  },
});
</script>
