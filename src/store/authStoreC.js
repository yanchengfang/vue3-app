import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { loginPCSystem, getUserInfo } from '@/api'


export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const token = ref(localStorage.getItem('token'))
  const userData = ref(null)

  // 登录操作
  const login = async (data) => {
    try {
      const res = await loginPCSystem(data);
      const { token, msg } = res
      console.log(res, 'res in pinia');
      token.value = token
      localStorage.setItem('token', token)
      ElMessage.success(msg)
      console.log(this);
      fetchUser()
    } catch (err) {}
  }


  // 登出操作
  // const logout = () => {
  //   token.value = null
  //   localStorage.removeItem('token')
  //   router.push('/login')
  // }

  // 获取用户信息
  const fetchUser = async () => {
    try {
      const res = await getUserInfo()
      console.log(token.value, '37');
      console.log(localStorage.getItem('token'), '37');
      console.log(res.data, '41');
    } catch(err) {
      // logout()
    }
  }

  return {token, login, fetchUser}
})