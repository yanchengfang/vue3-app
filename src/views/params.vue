<template>
  <h1>父页面: {{ count }}</h1>
  <el-button type="primary" @click="useDebounce(10)" style="margin: 10px 0 30px;">increase</el-button>
  <paramsChild :count="count"/>
</template>
<script setup>
import { ref, onUnmounted } from 'vue'
// import { debounce } from 'lodash-es'
import paramsChild from '@/components/Aone/params/Child.vue'
const count = ref(1)
const handleAdd = (val) => {
  count.value += val
}
const useDebounce = debounce((num) => handleAdd(num), 500, false)
// 添加防抖函数
function debounce (func, wait = 1000, immediately) {
  let timer;
  function debounced () {
    if (timer) clearTimeout(timer)
    if (immediately) {
      if (!timer) func.apply(this, arguments)
      timer = setTimeout(() => {
        timer = null
      }, wait) 
    } else {
      timer = setTimeout(() => {
        func.apply(this, arguments)
        timer = null
      }, wait) 
    }
  }
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

onUnmounted(() => {
  useDebounce.cancel();
})
</script>
<style scoped>
</style>