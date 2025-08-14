import { defineStore } from 'pinia';
import { getRandomToken } from '@/utils/tools.js'
import { loginPCSystem, getUserInfo } from '@/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    userData: {}
  }),

  actions: {
    // 设置 token 并持久化到 localStorage
    setToken(token) {
      this.token = token;
      localStorage.setItem('token', token);
    },

    // 清除 token 和用户信息
    clearToken() {
      this.token = null;
      this.userData = {};
      localStorage.removeItem('token');
    },

    // 模拟登录请求
    async login(data) {
      try {
        const res = await loginPCSystem(data);
        console.log({token: res.token});
        this.setToken(res.token);
      } catch (error) {
        this.clearToken();
        throw error;
      }
    },

    // 用户信息
    async fetchUser() {
      try {
        const res = await getUserInfo();
        console.log({'infoRes': res});
        if (res.code === 200) {
          this.userData = res.data
          this.handleExpireToken()
        }
      } catch (error) {
        throw error;
      }
    },
    // 退出登录
    logout() {
      this.clearToken();
    },
    // 模拟token过期（手动修改token）
    handleExpireToken() {
      setTimeout(() => {
        const expireToken = getRandomToken(40)
        this.setToken(expireToken);
      }, 10 * 60 * 1000)
    }
  }
});