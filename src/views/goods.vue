<template>
  <h1>商品列表</h1>
  <div v-for="item in goodsList" :key="item.id" class="main">
    <div class="goods">
      <div>{{item.id}}</div>
      <div>{{item.name}}</div>
      <div>{{item.price}}元</div>
    </div>
    <div class="count">
      <button @click="handleCount('minus', item.id, item.num)">-</button>
      <span>{{item.num}}</span>
      <button @click="handleCount('add', item.id)">+</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { goodsStore } from '@/store/goodsC'

const store = goodsStore()
const goodsList = ref(store.goodsData)

onMounted(async () => {
  await store.getGoodsListServer()
  goodsList.value = store.goodsData
})
const handleCount = (action, id, curNum) => {
  if (action === 'minus' && curNum === 0) return
  store.handleSelectGoods(action, id)
}
</script>

<style lang="scss" scoped>
.main {
  width: 50%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  .goods {
    width: 200px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    div {
      margin-right: 20px;
    }
  }
  .count {
    button {
      width: 20px;
      height: 20px;
    }
    span {
      margin: 0 10px;
    }
  }
}
</style>