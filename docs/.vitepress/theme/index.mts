import DefaultTheme from 'vitepress/theme'
import {
    AntDesignContainer,
    ElementPlusContainer,
    NaiveUIContainer,
} from '@vitepress-demo-preview/component';
import '@vitepress-demo-preview/component/dist/style.css';
import ZyyUi from '../../../packages/index'
import IconList from '~/components/IconList.vue'

import '../../../packages/styles/index.scss'

import './style.scss'

import 'uno.css'

// 2. 扩展默认主题
export default {
    ...DefaultTheme,
    // 3. 在应用级别的 setup 中全局注册
    enhanceApp({ app }) {
        // 全局挂载 Element Plus
        app.component('demo-preview', ElementPlusContainer);
        app.use(ZyyUi)
        app.component('IconList', IconList)
    },
}