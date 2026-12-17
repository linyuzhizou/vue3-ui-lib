import { defineConfig } from 'vitepress'
import {
  containerPreview,
  componentPreview,
} from '@vitepress-demo-preview/plugin';
import { resolve } from 'path' // Node.js 路径模块，需引入
import version from '../../packages/version';
console.log('当前文档版本：', version.version);
import  sidebar  from './constants/siderbar'
import vueJsx from '@vitejs/plugin-vue-jsx'
import UnoCSS from 'unocss/vite'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // GitHub Pages 项目站点部署在 https://linyuzhizou.github.io/vue3-ui-lib/
  base: '/vue3-ui-lib/',
  ignoreDeadLinks: true,
  title: "zyy-ui " + version.baseVersion,
  description: "UI组件库",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "组件", link: "/component-introduce" },
    ],
    sidebar: sidebar,

    socialLinks: [
      // { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],
    search: {
      provider: "local", 
      options: {
        translations: {
          button: {
            buttonText: "搜索",
          },
        },
      },
    },
  },
  markdown: {
    config(md) {
      md.use(containerPreview, { clientOnly: true });
      md.use(componentPreview, { clientOnly: true });
    },
  },
  vite: {
    resolve: {
      alias: [
        { find: "@", replacement: resolve(__dirname, "../../packages") },
        { find: "~", replacement: resolve(__dirname, "./vitepress") },
      ],
    },
    plugins: [
      // vue(),
      vueJsx(),
      UnoCSS(),
    ],
    server: {
      host: "0.0.0.0",
      port: 8888,
    },
  },
});
