# 基本使用

```bash
npm install zyy-ui --registry http://192.168.33.3:4873/
```
##### 按需引入
```js
// 组件、图标引入
import { Button,  CircleClose} from 'zyy-ui'
import 'zyy-ui/index.css'
```

##### 全局引入

```js
// main.ts
import ZYYUI, { zyyUiIcons } from 'zyy-ui'
import 'zyy-ui/index.css'

// 全局引入组件
app.use(ZYYUI)
// 全局引入图标
app.use(zyyUiIcons)
```
```js
// vite.config.ts
// 安装unplugin-vue-components包，自动生成全局组件类型
import path from 'path'
import Components from 'unplugin-vue-components/vite'
import type { ComponentResolver } from 'unplugin-vue-components'

export default defineConfig({
  plugins: [
    Components({
      dts: path.resolve(__dirname, 'components.d.ts'),
      resolvers: [
        ((name: string) => {
          if (/^y/i.test(name)) {
            return { name: name, from: 'zyy-ui' }
          }
          return null
        }) as ComponentResolver,
      ],
    })
  ],
})
```


