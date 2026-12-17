<template>
    <!-- 复用 ElButton 基础结构，扩展属性 -->
    <el-button-group  v-bind="mergedProps" v-if="$slots.default">
        <slot />
    </el-button-group>
    <el-button-group v-bind="mergedProps" v-else>
    </el-button-group>
</template>

<script setup lang="ts">
import { ElButtonGroup } from 'element-plus'
import type { YButtonGroupProps } from './type'
import { omit  } from 'lodash-es'

import { computed, useAttrs } from 'vue'

const props = withDefaults(defineProps<YButtonGroupProps>(), {
})

defineOptions({
  name: 'YButtonGroup',
  inheritAttrs: false
})

const attrs = useAttrs()

/** 避免单独使用attrs，丢失响应式 */
const mergedProps = computed(() => {
     return omit(
        {
            ...props,
            ...attrs,
        },
        // 过滤掉自定义的非 ElButtonGroup Props
        []
    )
})

</script>

<style scoped lang="scss">

</style>