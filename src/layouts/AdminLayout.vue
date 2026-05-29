<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import {
  Histogram,
  House,
  List,
  Monitor,
  Money,
  Notebook,
  Printer,
  Setting,
  ShoppingBag,
  Stamp,
  Ticket,
  User,
  UserFilled
} from '@element-plus/icons-vue'

type MenuItem = {
  path: string
  title: string
  icon: typeof House
}

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)

const menuItems: MenuItem[] = [
  { path: '/', title: '首页', icon: House },
  { path: '/page/content-management', title: '内容管理', icon: Notebook },
  { path: '/page/user-management', title: '用户管理', icon: UserFilled },
  { path: '/page/private-room-management', title: '包间管理', icon: List },
  { path: '/page/waiter-management', title: '座位码管理', icon: User },
  { path: '/page/venue-management', title: '场馆管理', icon: Monitor },
  { path: '/page/product-management', title: '商品管理', icon: ShoppingBag },
  { path: '/page/order-management', title: '订单管理', icon: Ticket },
  { path: '/page/data-statistics', title: '数据统计', icon: Histogram },
  { path: '/page/payment-management', title: '支付管理', icon: Money },
  { path: '/page/printer-management', title: '小票机管理', icon: Printer },
  { path: '/page/admin-management', title: '管理员管理', icon: Setting },
  { path: '/page/signboard-management', title: '指示牌管理', icon: Stamp }
]

const activePath = computed(() => route.path)

const handleSelect = async (path: string) => {
  if (path === activePath.value) return
  await router.push(path)
}

const logout = async () => {
  await ElMessageBox.confirm('确认退出登录？', '提示', {
    type: 'warning',
    confirmButtonText: '退出',
    cancelButtonText: '取消'
  })

  localStorage.removeItem('admin-token')
  await router.push('/login')
}
</script>

<template>
  <el-container class="admin-shell">
    <el-aside class="sidebar" :width="collapsed ? '72px' : '228px'">
      <div class="brand">
        <div class="brand-logo">A</div>
        <div v-show="!collapsed" class="brand-text">
          <strong>管理后台</strong>
          <span>Vue + Element Plus</span>
        </div>
      </div>

      <el-menu
        class="menu"
        :default-active="activePath"
        :collapse="collapsed"
        :collapse-transition="false"
        router
      >
        <el-menu-item
          v-for="item in menuItems"
          :key="item.path"
          :index="item.path"
          @click="handleSelect(item.path)"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <template #title>{{ item.title }}</template>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container class="main-area">
      <el-header class="header">
        <div class="header-left">
          <el-button text @click="collapsed = !collapsed">
            <el-icon><List /></el-icon>
          </el-button>
          <div class="page-title">{{ route.meta.title || '管理后台' }}</div>
        </div>

        <div class="header-right">
          <el-button plain @click="logout">退出登录</el-button>
        </div>
      </el-header>

      <el-main class="content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>
