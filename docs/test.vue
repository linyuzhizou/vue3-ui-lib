<template>
    <y-button type="primary" icon="Search" icon-position="right" @click="handleClick">
        搜索按钮
    </y-button>
    <y-button disabled>禁用按钮</y-button>
</template>

<script setup>
const handleClick = () => {
    console.log('自定义按钮点击')
}
</script>