# zyy-ui

[📖 在线文档 / 预览](https://linyuzhizou.github.io/vue3-ui-lib/)

## 修改命名空间
通过执行补丁npx patch-package element-plus，方可修改element-plus的命名空间。
1、node_modules/element-plus/es/hooks/use-namespace/index.mjs
-const defaultNamespace = "el";
+const defaultNamespace = "y";
对应着element-plus官方的：
<el-config-provider namespace="y">
    <!-- ... -->
</el-config-provider>
2、node_modules/element-plus/theme-chalk/src/mixins/config.scss
-$namespace: 'el' !default;
+$namespace: 'y' !default;
对应着element-plus官方的：
@forward 'element-plus/theme-chalk/src/mixins/config.scss' with (
  $namespace: 'y'
);


# 本地组件库真实调试

```bash
// 组件库打包后，在dist目录执行
npm link 
```

```bash
// 其他项目根目录执行, 便可将组件库链接到node_modules中
npm link zyy-ui
```

