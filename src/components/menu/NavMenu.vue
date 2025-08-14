<script setup>
import {ref, reactive} from 'vue';
let menuArr = reactive([
  {
    path: '/',
    name: '首页'
  },
  {
    path: '/cart',
    name: '购物车'
  },
  {
    path: '/user-center',
    name: '用户中心'
  },
  {
    path: '/login',
    name: '退出登录'
  },
])
</script>
<template>
  <div class="menu-content">
    <div class="menu-item" v-for="item in menuArr">
      <router-link :to="item.path">{{ item.name }}</router-link>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.menu-content {
  width: 100%;
  padding: 10px;
  height: 40px;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  border: 1px solid blue;
  position: fixed;
  top: 0;
  left: 0;
  .menu-item {
    font-size: 18px;
    font-weight: bold;
  }
}
</style>