

# 上传

通过点击或拖拽上传文件。

## 基础用法

使用 `slot` 自定义上传按钮类型和文本。设置 `limit` 和 `on-exceed` 来限制最大上传数量并指定超出限制时的处理方法。此外，你可以在 `before-remove` 钩子中中止删除文件。

<preview path="../examples/upload/basic.vue"></preview>

## 覆盖前一个文件

设置 `limit` 和 `on-exceed` 可以在选择新文件时自动替换前一个文件。

<preview path="../examples/upload/limit-cover.vue"></preview>

## 用户头像

使用 `before-upload` 钩子限制上传文件的格式和大小。

<preview path="../examples/upload/avatar.vue"></preview>

## 照片墙

使用 `list-type` 改变文件列表样式。

<preview path="../examples/upload/photo-wall.vue"></preview>

## 自定义缩略图

使用 `scoped-slot` 改变默认缩略图模板。

<preview path="../examples/upload/custom-thumbnail.vue"></preview>

## 带缩略图的文件列表

<preview path="../examples/upload/file-list-with-thumbnail.vue"></preview>

## 文件列表控制

使用 `on-change` 钩子函数控制上传文件列表。

<preview path="../examples/upload/file-list.vue"></preview>

## 拖拽上传

你可以将文件拖拽到特定区域进行上传。

<preview path="../examples/upload/drag-and-drop.vue"></preview>

## 上传目录 ^(2.13.1)

通过 `directory` 属性启用文件夹上传。

启用后，只能选择文件夹，选择文件夹后，文件夹内的文件将被平铺。

<preview path="../examples/upload/directory.vue"></preview>

## 手动上传

<preview path="../examples/upload/manual.vue"></preview>

## API

### Attributes

| Name                          | Description                                                                                                                                                                           | Type                                                                                                                                       | Default                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| action ^(required)            | 请求 URL。                                                                                                                                                                            | ^[string]                                                                                                                                  | #                                                                                                                  |
| headers                       | 请求头。                                                                                                                                                                              | ^[object]`Headers \| Record<string, any>`                                                                                                  | —                                                                                                                  |
| method                        | 设置上传请求方法。                                                                                                                                                                    | ^[string]                                                                                                                                  | post                                                                                                               |
| multiple                      | 是否允许多文件上传。                                                                                                                                                                  | ^[boolean]                                                                                                                                 | false                                                                                                              |
| data                          | 请求的附加选项。自 v2.3.13 起支持 `Awaitable` 类型和 `Function` 类型。                                                                                                                | ^[object]`Record<string, any> \| Awaitable<Record<string, any>>` / ^[Function]`(rawFile: UploadRawFile) => Awaitable<Record<string, any>>` | {}                                                                                                                 |
| name                          | 上传文件的字段名。                                                                                                                                                                    | ^[string]                                                                                                                                  | file                                                                                                               |
| with-credentials              | 是否发送 cookie 信息。                                                                                                                                                                | ^[boolean]                                                                                                                                 | false                                                                                                              |
| show-file-list                | 是否显示已上传文件列表。                                                                                                                                                              | ^[boolean]                                                                                                                                 | true                                                                                                               |
| drag                          | 是否启用拖拽上传模式。                                                                                                                                                                | ^[boolean]                                                                                                                                 | false                                                                                                              |
| accept                        | 接受上传的[文件类型](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-accept)，当 `thumbnail-mode === true` 时无效。                                              | ^[string]                                                                                                                                  | ''                                                                                                                 |
| crossorigin                   | 原生属性 [crossorigin](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/crossorigin)。                                                                                     | ^[enum]`'' \| 'anonymous' \| 'use-credentials'`                                                                                            | —                                                                                                                  |
| on-preview                    | 点击已上传文件时的钩子函数。                                                                                                                                                          | ^[Function]`(uploadFile: UploadFile) => void`                                                                                              | —                                                                                                                  |
| on-remove                     | 文件列表移除文件时的钩子函数。                                                                                                                                                        | ^[Function]`(uploadFile: UploadFile, uploadFiles: UploadFiles) => void`                                                                    | —                                                                                                                  |
| on-success                    | 文件上传成功时的钩子函数。                                                                                                                                                            | ^[Function]`(response: any, uploadFile: UploadFile, uploadFiles: UploadFiles) => void`                                                     | —                                                                                                                  |
| on-error                      | 文件上传失败时的钩子函数。                                                                                                                                                            | ^[Function]`(error: Error, uploadFile: UploadFile, uploadFiles: UploadFiles) => void`                                                      | —                                                                                                                  |
| on-progress                   | 文件上传时的钩子函数。                                                                                                                                                                | ^[Function]`(evt: UploadProgressEvent, uploadFile: UploadFile, uploadFiles: UploadFiles) => void`                                          | —                                                                                                                  |
| on-change                     | 文件状态改变时的钩子函数，添加文件、上传成功和上传失败时都会被调用。                                                                                                                   | ^[Function]`(uploadFile: UploadFile, uploadFiles: UploadFiles) => void`                                                                    | —                                                                                                                  |
| on-exceed                     | 文件超出数量限制时的钩子函数。                                                                                                                                                        | ^[Function]`(files: File[], uploadFiles: UploadUserFile[]) => void`                                                                        | —                                                                                                                  |
| before-upload                 | 上传文件之前的钩子函数，参数为待上传的文件。若返回 `false` 或返回一个 `Promise` 且被 reject，则停止上传。                                                                              | ^[Function]`(rawFile: UploadRawFile) => Awaitable<void \| undefined \| null \| boolean \| File \| Blob>`                                   | —                                                                                                                  |
| before-remove                 | 删除文件之前的钩子函数，参数为文件和文件列表。若返回 `false` 或返回一个 `Promise` 且被 reject，则停止删除。                                                                            | ^[Function]`(uploadFile: UploadFile, uploadFiles: UploadFiles) => Awaitable<boolean>`                                                      | —                                                                                                                  |
| file-list / v-model:file-list | 默认已上传的文件列表。                                                                                                                                                                | ^[array]`UploadUserFile[]`                                                                                                                 | []                                                                                                                 |
| list-type                     | 文件列表的类型。                                                                                                                                                                      | ^[enum]`'text' \| 'picture' \| 'picture-card'`                                                                                             | text                                                                                                               |
| auto-upload                   | 是否自动上传文件。                                                                                                                                                                    | ^[boolean]                                                                                                                                 | true                                                                                                               |
| http-request                  | 覆盖默认的 xhr 行为，允许你实现自己的上传文件请求。                                                                                                                                   | ^[Function]`(options: UploadRequestOptions) => XMLHttpRequest \| Promise<unknown>`                                                         | ajaxUpload [参考](https://github.com/element-plus/element-plus/blob/dev/packages/components/upload/src/ajax.ts#L55) |
| disabled                      | 是否禁用上传。                                                                                                                                                                        | ^[boolean]                                                                                                                                 | false                                                                                                              |
| limit                         | 最大允许上传数量。                                                                                                                                                                    | ^[number]                                                                                                                                  | —                                                                                                                  |
| directory ^(2.13.1)          | 是否支持上传目录。启用后，只能选择文件夹，选择文件夹后，文件夹内的文件将被平铺。                                                                                                        | ^[boolean]                                                                                                                                 | false                                                                                                              |

### Slots

| Name    | Description                         | Type                                           |
| ------- | ----------------------------------- | ---------------------------------------------- |
| default | 自定义默认内容。                    | -                                              |
| trigger | 触发文件选择框的内容。              | -                                              |
| tip     | 提示说明内容。                      | -                                              |
| file    | 缩略图模板内容。                    | ^[object]`{ file: UploadFile, index: number }` |

### Exposes

| Name         | Description                                                                                                                                      | Type                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| abort        | 取消上传请求。指定 `file` 时取消对应的待上传文件；不指定时取消所有待上传文件。                                                                     | ^[Function]`(file?: UploadFile) => void`                                          |
| submit       | 手动上传文件列表。                                                                                                                               | ^[Function]`() => void`                                                           |
| clearFiles   | 清空文件列表（此方法在 `before-upload` 钩子中不支持）。                                                                                           | ^[Function]`(status?: UploadStatus[]) => void`                                    |
| handleStart  | 手动选择文件。                                                                                                                                   | ^[Function]`(rawFile: UploadRawFile) => void`                                     |
| handleRemove | 手动移除文件。`file` 和 `rawFile` 已合并。`rawFile` 将在 `v2.2.0` 中移除。                                                                        | ^[Function]`(file: UploadFile \| UploadRawFile, rawFile?: UploadRawFile) => void` |

## Type Declarations

<details>
  <summary>显示类型声明</summary>

```ts
type UploadFiles = UploadFile[]

type UploadUserFile = Omit<UploadFile, 'status' | 'uid'> &
  Partial<Pick<UploadFile, 'status' | 'uid'>>

type UploadStatus = 'ready' | 'uploading' | 'success' | 'fail'

type Awaitable<T> = Promise<T> | T

type Mutable<T> = { -readonly [P in keyof T]: T[P] }

interface UploadFile {
  name: string
  percentage?: number
  status: UploadStatus
  size?: number
  response?: unknown
  uid: number
  url?: string
  raw?: UploadRawFile
}

interface UploadProgressEvent extends ProgressEvent {
  percent: number
}

interface UploadRawFile extends File {
  uid: number
  isDirectory?: boolean
}

interface UploadRequestOptions {
  action: string
  method: string
  data: Record<string, string | Blob | [string | Blob, string]>
  filename: string
  file: UploadRawFile
  headers: Headers | Record<string, string | number | null | undefined>
  onError: (evt: UploadAjaxError) => void
  onProgress: (evt: UploadProgressEvent) => void
  onSuccess: (response: any) => void
  withCredentials: boolean
}
```

</details>
