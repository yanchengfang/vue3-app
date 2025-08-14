import { defineStore } from "pinia";
import * as api from '@/api'

export const goodsStore = defineStore('cart', {
  state: () => ({
    goodsData: []
  }),
  getters: {
    sumNum: (state) => {
      return state.goodsData.length ? state.goodsData.reduce((font, next) => {
        return font + next.num * next.price
      }, 0) : '_'
    }
  },
  actions: {
    async getGoodsListServer() {
      if(this.goodsData.length) return
      try {
        const res = await api.getGoodsList()
        this.goodsData = res.data;
      } catch (error) {} 
    },
    handleSelectGoods(action, id) {
      this.goodsData = this.goodsData.map(item => {
        if (item.id === id) {
          action === 'minus' ? item.num-- : item.num++
        }
        return item
      })
    }
  },
});