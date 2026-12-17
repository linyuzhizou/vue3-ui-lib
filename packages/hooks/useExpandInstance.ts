import { onMounted, toRef } from "vue";
import type { ComponentInstance } from "vue";

/**
 * 用于复用原组件的实例属性与方法。
 * 将原组件实例的属性和方法暴露到外部, 复制到自定义暴露对象中，并保留响应式。
 * notice: 如果自定义暴露对象中已存在同名属性或方法，则优先使用自定义暴露对象的属性或方法。
 * @param instance 组件实例
 * @param data 自定义暴露对象
 */
export default function useExpandInstance(
  instance: ComponentInstance<any>,
  data: any,
) {
  onMounted(() => {
    if (instance.value) {
      Object.keys(instance.value).forEach((key) => {
        // @ts-ignore
        data[key] = data[key] || toRef(instance.value, key);
      });
    }
  });
}
