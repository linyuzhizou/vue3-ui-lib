import type { App, Plugin } from "vue";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import * as ElementPlusComponents from "element-plus";
import * as zyyComponents from "./components/index";
import "./styles/index.scss"; // 导入全局样式
import version from'./version'; // 导入版本信息

const __VERSION_INFO__ = version;
if (typeof window !== "undefined") {
  window.__VERSION_INFO__ = __VERSION_INFO__;
}
export { __VERSION_INFO__ };

// 所有已内部实现的组件数据
const components: { [key: string]: any } = { ...zyyComponents };
// 把 Element Plus 组件变为 ZyyUI 组件（前缀替换）
const otherComponents: { [key: string]: any } = {};
for (const [key, component] of Object.entries(ElementPlusComponents)) {
  if (key.startsWith("El")) {
    let key2 = key.replace(/^El/, "Y");
    otherComponents[key2] = { install(app: App) {
        // @ts-ignore
      app.component(key2, component);
    }};
  }
}

// 所有已内部实现的图标数据
const icons: { [key: string]: any } = {};
// 注册 Element Plus 图标为 ZyyUI 图标
const otherIcons: { [key: string]: any } = {};
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  otherIcons[key] = component;
}

// 全局组件注册方法
const install = (app: App): any => {
  Object.values({ ...otherComponents, ...components }).forEach((component) => {
    component.install?.(app);
  });
};
// 全局图标注册方法
const iconsInstall = (app: App): any => {
  for (const [key, component] of Object.entries({ ...otherIcons, ...icons })) {
    app.component(key, component);
  }
};



// 导出组件（按需引入）
// 如果这里出现重复导出的错误，请执行generate-el.mjs脚本重新生成el.ts文件
export * from "./el"; //用于兜底
// // @ts-ignore
export *  from "./components/index";

// 导出默认安装方法（支持 Vue.use()）
export default { install } as Plugin;
export const zyyUiIcons = {
  install: iconsInstall,
  icons: { ...otherIcons, ...icons }
} as Plugin
