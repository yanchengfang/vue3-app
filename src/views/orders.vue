<template>
  <h2 style="margin-bottom: 15px">订单中心</h2>
  <div v-for="item in goodsList" :key="item.id">
    <div v-if="item.num !== 0" class="item">
      <span style="color:#456789;font-weight:600;font-size:20px">{{ item.name }}</span>
      <span><h3>单价：</h3>{{ item.price }}￥</span>
      <span><h3>数量：</h3>{{ item.num }}</span>
      <span><h3>价格：</h3>{{ item.num * item.price }}￥</span>
    </div>
  </div>
  <h1 style="margin-top: 15px">合计：<span style="color: red">{{ sumNum }}</span> ￥</h1>
</template>
<script setup>
import { computed, ref } from 'vue'
import { goodsStore } from '@/store/goodsC'

const store = goodsStore()
const goodsList = store.goodsData
const sumNum = store.sumNum

// const sum = computed(() => {
//   return goodsList.reduce((font, next) => {
//     return font + next.num * next.price
//   }, 0)
// })
</script>
<style lang="scss" scoped>
.item {
  > span {
    margin-right: 30px;
    h3 {
      display: inline-block;
    }
  }
}
</style>