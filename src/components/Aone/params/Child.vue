<template>
  <h2>子页面: 
    <br/>
    <span>传入的值：{{ count }}</span>
    <br/>
    x2：<span style="color: red">{{ doubleCount }}</span>
  </h2>
</template>
<script setup>
import { defineProps, ref, watchEffect, computed } from 'vue'
const props = defineProps({
  count: {
    type: Number,
    required: true
  }
})


// 响应式原理

// 1.不会变化
// const doubleCount= ref(props.count * 2)
// 原因: 数据和数据没有办法进行关联，只有和函数关联才能触发响应式

// 2. 会变化
const doubleCount = ref(0)
watchEffect(() => {
  doubleCount.value = props.count * 2
})

// 3
// function useDouble (count) {
//   const doubleCount = ref(count * 2)
//   watchEffect(() => {
//     doubleCount.value = count * 2
//   })

//   return doubleCount
// }

// const doubleCount = useDouble(props.count)

// 4
// const doubleCount = computed(() => {
//   return props.count * 2
// })

// 5
// function useDouble (count) {
//   const doubleCount = computed(() =>  count * 2)
//   return doubleCount
// }
// const doubleCount = useDouble(props.count)
</script>
<style scoped>
</style>