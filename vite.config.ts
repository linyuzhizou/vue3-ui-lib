import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import path from 'path'
import dts from 'vite-plugin-dts'
import vueJsx from '@vitejs/plugin-vue-jsx'
import  { viteStaticCopy }  from 'vite-plugin-static-copy'


export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    // 自动导入 Element Plus 组合式 API
    AutoImport({
      resolvers: [ElementPlusResolver()],
      dts: path.resolve(__dirname, 'auto-imports.d.ts'),
    }),
    // 自动导入 Element Plus 组件（按需引入样式）
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass', // 配合自定义主题，导入 SCSS 源文件
        }),
      ],
      dts: path.resolve(__dirname, 'components.d.ts'),
    }),
    dts({
      tsconfigPath: './tsconfig.build.json',
      outDir: './dist'
    }),
    viteStaticCopy({
      targets:  [
        {
          src: './package.json',
          dest: './',
          transform: (content) => {
            const manifest = JSON.parse(content.toString())
            const scripts = manifest.scripts || {}
            delete scripts.postinstall
            
            // 读取./packages/version.ts中的版本信息
            const versionInfo = require('./packages/version').default
            manifest.version = versionInfo.baseVersion + versionInfo.version.split('.').pop()
           
            // 格式化输出
            return Buffer.from(
              JSON.stringify(manifest, null, 2),
              'utf-8'
            )
          }
        }
      ],
    }),
  ],
  resolve: {
    // 配置路径别名，方便组件导入
    alias: {
      '@': path.resolve(__dirname, './packages'),
    },
  },
  build: {
    // 打包目标：组件库
    lib: {
      entry: path.resolve(__dirname, 'packages/index.ts'), // 入口
      name: 'ZyyUI', // 全局变量名（UMD 格式）
      fileName: (format) => `zyy-ui.${format}.js`, // 输出文件名
    },
    rollupOptions: {
      // 排除 Vue（避免打包重复依赖）
      external: ['vue'],
      output: {
        // 全局变量映射（UMD 格式）
        globals: {
          vue: 'Vue'
        },
      },
    },
    // 禁用 CSS 拆分（统一打包到 JS 或单独 CSS）
    cssCodeSplit: true,
  },
})