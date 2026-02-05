import { FieldEditor } from 'ComponentCore';

const EDITOR_MAPPING = {
  width: new FieldEditor({
    field: 'selfAdaption',
    fieldGroup: ['width', 'height', 'top', 'right', 'left', 'bottom', 'floatGap', 'isFloatLeft', 'isFloatRight', 'isFloatTop', 'isHorizontalFill', 'isVerticalFill', 'isHorizontalAlign', 'isFixedPosition', 'isLocateRightSide', 'fixedType', 'adaptionName', 'isInitDefaultState'],
    label: '',
    editorName: 'editor-type-self-adaption',
    fieldGetType: FieldEditor.FIELD_TYPE.INSTANCE,
    fieldSetType: FieldEditor.FIELD_TYPE.CUSTOM,
    fieldCancelType: FieldEditor.FIELD_TYPE.INSTANCE,
    fieldInfluence: ['paragraph'],
  }),
  title: new FieldEditor({
    field: 'alias',
    layout: FieldEditor.LAYOUT_CONFIG.NO1TITLELEVEL,
    editorName: 'editor-type-string-international',
    fieldGetType: FieldEditor.FIELD_TYPE.INSTANCE,
    fieldSetType: FieldEditor.FIELD_TYPE.INSTANCE,
  }),
  exegesis: new FieldEditor({
    field: 'exegesis',
    label: '字段说明',
    layout: FieldEditor.LAYOUT_CONFIG.NO1TITLELEVEL,
    editorName: 'editor-type-textarea',
    fieldGetType: FieldEditor.FIELD_TYPE.PROPS,
    fieldSetType: FieldEditor.FIELD_TYPE.PROPS,
  }),
  ext: new FieldEditor({
    field: 'extProps',
    // label: '拓展配置',
    layout: FieldEditor.LAYOUT_CONFIG.NO1TITLELEVEL,
    editorName: 'editor-type-ext',
    fieldGetType: FieldEditor.FIELD_TYPE.PROPS,
    fieldSetType: FieldEditor.FIELD_TYPE.PROPS,
  }),
  name: new FieldEditor({
    field: 'field',
    editorOptions: {
      isEdit: true,
    },
    layout: FieldEditor.LAYOUT_CONFIG.NO1TITLELEVEL,
    editorName: 'editor-type-string-copy',
    fieldGetType: FieldEditor.FIELD_TYPE.INSTANCE,
    fieldSetType: FieldEditor.FIELD_TYPE.INSTANCE,
  }),
  clearable: new FieldEditor({
    field: 'isClearable',
    label: '清除按钮',
    editorName: 'editor-type-switch',
    layout: FieldEditor.LAYOUT_CONFIG.LEFT + FieldEditor.LAYOUT_CONFIG.ISCHECK,
    fieldGetType: FieldEditor.FIELD_TYPE.PROPS,
    fieldSetType: FieldEditor.FIELD_TYPE.PROPS,
  }),
  placeholder: new FieldEditor({
    field: 'placeholder',
    label: '提示语',
    layout: FieldEditor.LAYOUT_CONFIG.NO1TITLELEVEL,
    editorName: 'editor-type-string-international',
    fieldGetType: FieldEditor.FIELD_TYPE.PROPS,
    fieldSetType: FieldEditor.FIELD_TYPE.PROPS,
  }),
};
export default EDITOR_MAPPING;
