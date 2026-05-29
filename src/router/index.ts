import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { ElMessage } from 'element-plus'
import AdminLayout from '../layouts/AdminLayout.vue'
import LoginView from '../views/LoginView.vue'
import HomeView from '../views/HomeView.vue'
import PageView from '../views/PageView.vue'

const menuRoutes: RouteRecordRaw[] = [
  { path: '/page/content-management', name: 'content-management', title: '内容管理' },
  { path: '/page/user-management', name: 'user-management', title: '用户管理' },
  {
    path: '/page/private-room-management',
    name: 'private-room-management',
    title: '包间管理'
  },
  { path: '/page/waiter-management', name: 'waiter-management', title: '座位码管理' },
  { path: '/page/venue-management', name: 'venue-management', title: '场馆管理' },
  { path: '/page/product-management', name: 'product-management', title: '商品管理' },
  { path: '/page/order-management', name: 'order-management', title: '订单管理' },
  { path: '/page/data-statistics', name: 'data-statistics', title: '数据统计' },
  { path: '/page/payment-management', name: 'payment-management', title: '支付管理' },
  { path: '/page/printer-management', name: 'printer-management', title: '小票机管理' },
  { path: '/page/admin-management', name: 'admin-management', title: '管理员管理' },
  { path: '/page/signboard-management', name: 'signboard-management', title: '指示牌管理' }
].map((item) => ({
  path: item.path,
  name: item.name,
  component: PageView,
  meta: { title: item.title }
}))

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/',
    component: AdminLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: HomeView
      },
      ...menuRoutes
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const isLoggedIn = localStorage.getItem('admin-token') === 'mock-token'

  if (to.path !== '/login' && !isLoggedIn) {
    ElMessage.warning('请先登录')
    return '/login'
  }

  if (to.path === '/login' && isLoggedIn) {
    return '/'
  }

  return true
})

export default router
