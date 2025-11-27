## XDynamicForm

动态表单

### 基本用法

``` vue
<template>
  <x-dynamic-form :fields="fields"></x-dynamic-form>
</template>
<script>
export default {
  data() {
    retrun {
      fields: [{
        name: 'fieldName1', // 字段名
        label: '字段标题',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '默认值',
        disabled: false, // 是否可编辑
        // 表单验证规则
        rules: [{ 'required': true, 'message': '请输入安卓适用版本', 'trigger': 'blur' }],
        // 下拉列表的选项列表
        valueList: [{
          label: '选项名',
          value: '选项值'
        }],
        placeholder: '占位文本'
      }]
    }
  }
}
</script>
```

### Attributes

| 参数       | 说明                 | 类型   | 可选值 | 默认值                                                       |
| ---------- | -------------------- | ------ | ------ | ------------------------------------------------------------ |
| labelWidth | 字段标题宽度         | String | —      | 120px                                                        |
| fields     | 动态字段的数组       | Array  | —      | []                                                           |
| fieldAttr  | 动态字段的属性的别名 | Object | —      | {   name: 'name',   label: 'label',   type: 'type',   value: 'value',   disabled: 'disabled',   rules: 'rules',   valueList: {     name: 'valueList',     label: 'label',     value: 'value'   },   placeholder: 'placeholder' } |

### Slot

| 参数 | 说明     |
| ---- | -------- |
| —    | 扩展内容 |

### Methods

| 方法名称  | 说明           | 回调参数                |
| --------- | -------------- | ----------------------- |
| resetForm | 使表单输入重置 | —                       |
| submit    | 提交表单       | （formData: 表单数据 ） |
