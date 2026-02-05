<script>
import { defineComponent, computed, onMounted, ref, inject } from 'vue';
import { safeParseJson } from '@hussar/toolbox';
import IRadio from './components/IRadio.vue';
import {
  KEY_FORM_ACTION,
  widgetPropTypes,
  emitWidgetChange,
} from '@hussar/app-core-share';
import { hussarAxiosRequestUtils } from 'hussar-base';

export default defineComponent({
  name: 'JXDExtTorganType',
  props: {
    ...widgetPropTypes,
  },
  setup(props, ctx) {
    onMounted(() => {
      if (props.action === KEY_FORM_ACTION.INFO) {
        getOrgTypeByPid();
      }
    });
    const showValue = ref('');
    const model = computed({
      set(val) {
        ctx.emit('input', val);
        emitWidgetChange(props, val);
      },
      get() {
        return props.value;
      },
    });
    const formData = inject('formData');
    const parentId = formData.PARENT_NAME_id;
    const getOrgTypeByPid = () => {
      hussarAxiosRequestUtils.getAction(
        'hussarBase/authorization/organ/getOrganizationTypeByParentId',
        { parentId }
      ).then((res) => {
        res.data.forEach((item) => {
          if (item.organType === props.value) {
            showValue.value = item.organTypeName;
          }
        });
      });
    };

    return {
      model,
      showValue,
      getOrgTypeByPid,
      parentId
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
      <IRadio
        v-model={this.model}
        parentId={this.parentId}
      />
    );
  },
});
</script>
