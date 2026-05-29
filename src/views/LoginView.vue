<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const form = reactive({
  username: 'admin',
  password: '123456'
})

const handleLogin = async () => {
  if (!form.username || !form.password) {
    ElMessage.error('请输入账号和密码')
    return
  }

  localStorage.setItem('admin-token', 'mock-token')
  ElMessage.success('登录成功')
  await router.push('/')
}
</script>

<template>
  <div class="login-page">
    <div class="login-panel">
      <div class="login-copy">
        <h1>后台管理系统</h1>
        <p>登录后进入首页，通过左侧菜单查看各业务模块。</p>
      </div>

      <el-card class="login-card" shadow="never">
        <template #header>
          <div class="card-title">账号登录</div>
        </template>

        <el-form label-position="top">
          <el-form-item label="账号">
            <el-input v-model="form.username" placeholder="请输入账号" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="form.password"
              placeholder="请输入密码"
              type="password"
              show-password
            />
          </el-form-item>
          <el-button type="primary" class="login-btn" @click="handleLogin">登录</el-button>
        </el-form>
      </el-card>
    </div>
  </div>
</template>
