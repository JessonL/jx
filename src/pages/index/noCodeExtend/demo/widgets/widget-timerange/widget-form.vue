<script>
import { defineComponent, computed, ref, inject, onBeforeUnmount } from "vue";
import dayjs from "dayjs";
import { safeParseJson, safeJsonStringify } from "@hussar/toolbox";
import ITimeRange from "./components/ITimeRange.vue";
import {
  KEY_FORM_ACTION,
  widgetPropTypes,
  emitWidgetChange,
  onWidgetChange,
} from "@hussar/app-core-share";
import { filter, debounceTime } from "rxjs/operators";

export default defineComponent({
  name: "JXDExtTtimerange",
  props: {
    ...widgetPropTypes,
  },
  setup(props, ctx) {
    const val = ref(null);
    const formSchema = inject("formSchema");
    const model = computed({
      set(val) {
        // console.log("JXDExtTtimerange set val = ", val);
        let range = null;
        if (val) {
          range = val.filter((t) => t);
          if (range.length) {
            range = val.map((item) => {
              return dayjs(item, "YYYY-MM-DD HH:mm:ss").format("HH:mm:ss"); //  item.split(" ")[1];
            });
          }
        }
        const str = safeJsonStringify(range);
        // console.log("JXDExtTtimerange set str = ", str);
        ctx.emit("input", str);
        emitWidgetChange(props, range);
      },
      get() {
        let range = null;
        if (props.value) {
          let arr = safeParseJson(props.value, null);
          if (arr) {
            const dateStr = dayjs().format("YYYY-MM-DD");
            range = arr.map((time) => {
              return `${dateStr} ${time}`;
            });
          }
        }
        // console.log("JXDExtTtimerange get = ", range);
        return range;
      },
    });

    const subscription = onWidgetChange() // 固定写法，用于创建一个可观察对象
      // .pipe(
      //   filter((data) => data.name === 'ext79p5xg9sntb7b'),  // 筛选特定组件发送的消息
      //   debounceTime(300) // 截留防抖，在一定毫秒内忽略后续的值，推荐300
      // )
      .subscribe((data) => { // 订阅消息，data 为获取到的变化的值
        console.log("JXDExtTtimerange subscription data = ", data);
      });
      
    onBeforeUnmount(() => {
      subscription.unsubscribe(); // 需要在组件销毁时手动取消订阅
    });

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
      const val = props.value;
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
      formSchema,
      model,
      val,
      showValue,
      format,
      separator,
    };
  },
  render() {
    // widgetPropTypes在props中解构后可以通过this访问其内部的属性
    if (this.action === KEY_FORM_ACTION.INFO) {
      // INFO表示详情页，组件只读
      return (
        <div
          class={[
            "jxdn-form-item-info", // 零代码表单详情页组件基础样式类
            { "jxdn-form-item-info--empty": !this.showValue }, // 详情页组件值为空时的基础样式类
            { "style-plain": this.formSchema.props.style === "plain" },
          ]}
        >
          {this.showValue || "--"}
        </div>
      );
    }
    return (
      <ITimeRange
        v-model={this.model}
        disabled={this.disabled} // 高级功能-字段控制
        format={this.format}
        separator={this.separator}
        clearable={this.schema.props.isClearable} // 自定义属性
      />
    );
  },
});
</script>
