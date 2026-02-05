<script>
import { defineComponent, computed, onMounted, ref, watch } from 'vue';
import { hussarAxiosRequestUtils } from 'hussar-base';

export default defineComponent({
  name: `JXDExtWidgetOrganRadioShow`,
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
    onMounted(() => {
      getOrgTypeByPid();
    });
    const showValue = ref('');
    const options = ref([]);
    watch(
      () => props.record[props.schema.name],
      (val) => {
        options.value.forEach((item) => {
          if (item.organType === val) {
            showValue.value = item.organTypeName;
          }
        });
      },
      { immdiate: true, deep: true }
    );
    const getOrgTypeByPid = () => {
      hussarAxiosRequestUtils.getAction(
        'hussarBase/authorization/organ/getOrganizationTypeByParentId',
        { parentId: 1 }
      ).then((res) => {
        options.value = res.data;
        res.data.forEach((item) => {
          const val = props.record[props.schema.name];
          if (item.organType === val) {
            showValue.value = item.organTypeName;
          }
        });
      });
    };
    return {
      showValue,
      getOrgTypeByPid,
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
