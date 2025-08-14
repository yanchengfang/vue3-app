<template>
  <!-- 路由配置层级关系决定展示的哪个router-view -->
  <router-view></router-view>
</template>
<script setup lang="ts">
import { provide, ref } from 'vue'

//SECTION 依赖注入
let hello = ref("hello") 
provide("hello", hello)
</script>
<style scoped>
</style>
