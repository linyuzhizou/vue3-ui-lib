<template>
    <!-- 复用 ElButton 基础结构，扩展属性 -->
    <el-button  v-bind="mergedProps" ref="buttonRef">
        <template #default="data" v-if="$slots.default">
            <slot v-bind="data || {}" />    
        </template>
        <template #loading="data" v-if="$slots.loading">
            <slot name="loading" v-bind="data || {}" />    
        </template>
        <template #icon="data" v-if="$slots.icon">
            <slot name="icon" v-bind="data || {}" />    
        </template>
    </el-button>
</template>

<script setup lang="ts">
import { ElButton } from 'element-plus'
import type {  YButtonProps } from './type'
import { omit  } from 'lodash-es'
import { computed, useAttrs, ref } from 'vue'
import useExpandInstance from '../../hooks/useExpandInstance'

const props = withDefaults(defineProps<YButtonProps>(), {
})

defineOptions({
  name: 'YButton',
  inheritAttrs: false
})

const buttonRef = ref<InstanceType<typeof ElButton> | null>(null);

const attrs = useAttrs()

/** 避免单独使用attrs，丢失响应式 */
const mergedProps = computed(() => {
    return omit(
        {
            ...props,
            ...attrs,
        },
        // 过滤掉自定义的非 ElButton Props
        []
    )
})

// dispose 方法，用于清理组件
const dispose = () => {
    // 这里可以添加清理逻辑，例如移除事件监听器等
}

// 自定义暴露的方法或属性
let customExpose = {
    dispose
}

// 复用 ElButton 组件实例的方法和属性
useExpandInstance(buttonRef, customExpose)

defineExpose(customExpose)


</script>

<style scoped lang="scss">
</style>