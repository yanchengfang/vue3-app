import axios from '../utils/request.js'

//* 登录接口
export const loginPCSystem = (data) => {
  return axios({
    url: '/api/windmill/wheat/fileds/login',
    method: 'post',
    data,
    isLoading: true,
    delay: 500
  })
}

//* 获取用户信息
export const getUserInfo = () => {
  return axios({
    url: '/api/windmill/wheat/fileds/info',
    method: 'get',
    isLoading: true,
    delay: 700
  })
}

//* 获取商品信息
export const getGoodsList = () => {
  return axios({
    url: '/api/windmill/wheat/fileds/goods',
    method: 'get',
    isLoading: true,
    delay: 500
  })
}

