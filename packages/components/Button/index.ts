import YButton from './Button.vue'
import YButtonGroup from './ButtonGroup.vue'
import type { App } from 'vue'

// 支持按需引入
YButton.install = (app: App) => {
    app.component('YButton', YButton)
    app.component('YButtonGroup', YButtonGroup)
}

export default YButton

export { YButtonGroup }
export * from './type'