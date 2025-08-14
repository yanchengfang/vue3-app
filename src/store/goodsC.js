import { defineStore } from "pinia";
import { ref, computed } from 'vue'
import * as api from '@/api'

export const goodsStore = defineStore('cart', () => {
  const goodsData = ref([])

  const sumNum = computed(() => {
    return goodsData.value.length ? goodsData.value.reduce((font, next) => {
      return font + next.num * next.price
    }, 0) : '-'
  })

  const getGoodsListServer = async () => {
    if (goodsData.value.length !== 0) return
    const res = await api.getGoodsList()
    goodsData.value = res.data
  }

  const handleSelectGoods = (action, id) => {
    goodsData.value = goodsData.value.map(item => {
      if (item.id === id) {
        action === 'minus' ? item.num-- : item.num++
      }
      return item
    })
  }

  return { goodsData, sumNum, handleSelectGoods, getGoodsListServer }
})