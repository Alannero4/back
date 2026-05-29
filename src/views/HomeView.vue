<script setup lang="ts">
const stats = [
  { label: '今日订单', value: '128' },
  { label: '新增用户', value: '36' },
  { label: '支付成功', value: '96%' },
  { label: '在线场馆', value: '12' }
]

const tableData = Array.from({ length: 6 }).map((_, index) => ({
  name: `门店 ${index + 1}`,
  order: 100 + index * 8,
  user: 50 + index * 3,
  revenue: `${(3.2 + index * 0.4).toFixed(1)} 万`
}))
</script>

<template>
  <div class="page">
    <section class="summary-grid">
      <el-card v-for="item in stats" :key="item.label" shadow="never">
        <div class="summary-label">{{ item.label }}</div>
        <div class="summary-value">{{ item.value }}</div>
      </el-card>
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>首页概览</h2>
          <p>这里后续可以接入图表、待办和关键运营指标。</p>
        </div>
      </div>

      <el-table :data="tableData" border stripe>
        <el-table-column prop="name" label="门店" />
        <el-table-column prop="order" label="订单数" />
        <el-table-column prop="user" label="用户数" />
        <el-table-column prop="revenue" label="营业额" />
      </el-table>
    </section>
  </div>
</template>
