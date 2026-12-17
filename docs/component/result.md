

# 结果页

用于反馈用户操作结果或访问异常。

## 基本用法

`primary` 类型在 ^(2.9.11) 版本中添加。

<preview path="../examples/result/basic-usage.vue"></preview>

## 自定义内容

<preview path="../examples/result/customized-content.vue"></preview>

## API

### 属性

| 名称      | 描述         | 类型                                                                       | 默认值 |
| --------- | ------------ | -------------------------------------------------------------------------- | ------ |
| title     | 结果页标题   | ^[string]                                                                  | ''     |
| sub-title | 结果页副标题 | ^[string]                                                                  | ''     |
| icon      | 结果页图标类型 | ^[enum]`'primary' (2.9.11) \| 'success' \| 'warning' \| 'info' \| 'error'` | info   |

### 插槽

| 名称      | 描述                 |
| --------- | -------------------- |
| icon      | 作为结果图标的内容   |
| title     | 作为结果标题的内容   |
| sub-title | 作为结果副标题的内容 |
| extra     | 作为结果额外区域的内容 |