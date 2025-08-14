import axios from 'axios';
import { ElMessage, ElLoading} from 'element-plus'
import qs from 'qs';

const http = axios.create({
  baseURL: '',
  timeout: 10 * 1000
});

// 请求拦截器
http.interceptors.request.use(
  (config) => {
    console.log(config, '请求拦截 ====== config ======');
    
    const token = localStorage.getItem('token') || ''
    if (!config.url.includes('/login')) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config;
  },
  (error) => {
    return Promise.reject(error)
  }
);

// 响应拦截器
http.interceptors.response.use(
  (response) => {
    console.log(response, '（接口）成功响应拦截 =============');
    const { config: { isLoading, delay }, data: { code, msg } } = response

    // 全局loading
    const options = {
      lock: true,
      text: 'Loading',
      background: 'rgba(0, 0, 0, 0.5)',
    }
    const loading = isLoading ? ElLoading.service(options) : false

    return new Promise((reslove, reject) => {
      setTimeout(() => {
        if (loading) loading.close()
        if (code === 200 || code === 201) {
          reslove(response.data)
        } else {
          console.log('接口请求成功的错误处理');
          ElMessage.error(msg)
          reject(response.data) // 返回失败promise，一样可以进入catch
        }
      }, delay)
    })
  },
  (error) => {
    console.log('4xx/5xx 接口报错触发错误响应 进入catch', error)
    ElMessage.error(error.response.data.msg)
    return Promise.reject(error.response.data)
  }
);

export default http;