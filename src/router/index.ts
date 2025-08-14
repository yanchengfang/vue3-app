import { 
  createRouter, 
  createWebHistory,
  // createWebHashHistory
} from 'vue-router'
import login from '@/views/login.vue'

const routes = [
  {
    path: "/",
    name: '/',
    redirect: '/params/center',
    component: () => import('@/layout/layout.vue'),
    children: [
      {
        path: "/users/list",
        name: 'users',
        component: () => import('@/views/users.vue')
      },
      {
        path: "/goods/list",
        name: 'goods',
        meta: { requiresAuth: true},
        component: () => import('@/views/goods.vue')
      },
      {
        path: "/goods/cart",
        name: 'cart',
        component: () => import('@/views/cart.vue')
      },
      {
        path: "/goods/history",
        name: 'history',
        component: () => import('@/views/history.vue')
      },
      {
        path: "/orders/center",
        name: 'orders',
        component: () => import('@/views/orders.vue')
      },
      {
        path: "/params/center",
        name: 'params',
        component: () => import('@/views/params.vue')
      },
      {
        path: "/settings/center",
        name: 'settings',
        component: () => import('@/views/settings.vue')
      }
    ]
  },
  {
    path: "/login",
    name: '登录',
    component: login
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
router.beforeEach(async (_to, _from, next) => {
  next()
})
export default router;