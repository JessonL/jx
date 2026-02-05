<script lang="jsx">
import { defineComponent, onMounted, computed, ref, inject } from 'vue';
import { hussarAxiosRequestUtils } from 'hussar-base';
import { JItemTag, JItemTagGroup, JRadio, JRadioGroup, TippyDirective } from '@hussar/components';
import {
  dispatchEvent,
  emitWidgetChange,
  fixedRadioContent,
  FORM_INFO_SHOW_STYLE,
  KEY_FORM_ACTION,
  KEY_SCHEMA_TYPE,
  KEY_WIDGET_ACTION_TYPE,
  KEY_OTHER_OPTION,
  transferDataValue,
  useNewOptions,
  useOptionColor,
  useOptionsMap,
} from '@hussar/app-core-share';
export default defineComponent({
  name: 'IRadio',
  props: {
    value: {
      type: String,
      default: '',
    },
    parentId: {
      type: [String, Number],
      default: '1',
    }
  },
  components: {
    JRadioGroup,
    JRadio,
    JItemTag,
  },
  setup(props, ctx) {
    onMounted(() => {
      getOrgTypeByPid();
    });
    const configTypeList = ref([]);
    const defaultVal = ref('');
    // const _value = ref(props.value);
    const getOrgTypeByPid = () => {
      hussarAxiosRequestUtils.getAction(
        'hussarBase/authorization/organ/getOrganizationTypeByParentId',
        { parentId: props.parentId }
      ).then((res) => {
        configTypeList.value = res.data;
        if (!props.value) {
          _value.value = res.data[0]?.organType;
        }
      });
    };

    const _value = computed({
      get() {
        return props.value;
      },
      set(val) {
        ctx.emit('input', val);
      },
    });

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
      getOrgTypeByPid,
      configTypeList,
    };
  },
  render() {
    return (
      <JRadioGroup
      >
        {
          this.configTypeList.map((option) => {
            return (
              <JRadio
                vModel={this.model}
                name={option.organTypeName}
                native-value={option.organType}
                key={option.organType}
              >
                {option.organTypeName}
              </JRadio>
            );
          })
        }
      </JRadioGroup>
    );
  },
});
</script>
<style lang="scss">
@import "../assets/index.scss";
</style>
