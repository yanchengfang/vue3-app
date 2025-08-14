<template>
  <el-menu
    active-text-color="#ffd04b"
    background-color="#545c64"
    class="el-menu-vertical-demo"
    :default-active="defaultActive"
    text-color="#fff"
    unique-opened
    router
  >
    <el-sub-menu :index="item.path" v-for="(item, index) in list" :key="item.id">
      <template #title>
        <el-icon>
          <component :is="iconList[index]"></component>
        </el-icon>
        <span>{{ item.authName }}</span>
      </template>
      <el-menu-item :index="i.path" v-for="i in item.children" :key="i.id">
        <el-icon>
          <component is="Menu"></component>
        </el-icon>
        <span>{{ i.authName }}</span>
      </el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>
<script setup>
import { defineProps, onMounted, onUpdated, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const iconList = ref(['user', 'shop', 'tickets', 'pie-chart', 'setting'])
const defaultActive = ref(route.path)
const props = defineProps({
  list: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>
<style scoped>
</style>