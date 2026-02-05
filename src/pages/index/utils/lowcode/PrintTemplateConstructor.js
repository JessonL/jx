import * as HussarRouter from '@/utils/HussarRouter';

/**
 * 自定义打印模板参数构造方法
 */
export class PrintTemplateConstructor {
  constructor(props) {
    this.id = props.id;
    this.templateMap = props.templateMap;
    this.name = props.name;
    this.result = {};
  }
  generateResult(self) {
    const mapping = this.templateMap.find((map) => map.templateId === this.id);
    if (mapping) {
      this.result = {
        id: mapping.templateId || '', // 模板id
        name: this.name || mapping.name || '', // 模板名称
        type: 'word',
        i18nKeys: mapping.i18nKeys || '', // 模板名称key
        noLowType: 'lowCode', // 区分零低
        lowApiInfo: {
          type: mapping.type || '', // api/非api
          methods: mapping.apiFileName || '', // 所有动态方法
          params: {
            templateId: mapping.templateId || '', // 模板id
            formId: mapping.formId || HussarRouter.query(self, 'businessId'),
            queryObj: mapping.params || '',
            params: mapping.apiParams || '',
          }, // 访问动态接口的参数
          methodName: mapping.methodName || '', // 动态方法
        },
      };
    }
    return this.result;
  }
}
