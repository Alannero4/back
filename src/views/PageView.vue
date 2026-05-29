<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => (route.meta.title as string) || (route.params.title as string) || '页面')

const filters = [
  { label: '名称', placeholder: '请输入名称' },
  { label: '状态', placeholder: '请选择状态' },
  { label: '时间', placeholder: '请选择时间' }
]

const tableData = Array.from({ length: 8 }).map((_, index) => ({
  id: `${index + 1}`,
  name: `${title.value} 条目 ${index + 1}`,
  status: index % 2 === 0 ? '启用' : '停用',
  updatedAt: '2026-05-29 12:00:00'
}))
</script>

<template>
  <div class="page">
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>{{ title }}</h2>
          <p>当前先提供筛选区和列表区，后续按具体业务继续细化。</p>
        </div>
        <el-button type="primary">新增{{ title }}</el-button>
      </div>

      <el-form :inline="true" class="filter-form">
        <el-form-item v-for="item in filters" :key="item.label" :label="item.label">
          <el-input :placeholder="item.placeholder" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button>重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" border stripe>
        <el-table-column prop="id" label="编号" width="100" />
        <el-table-column prop="name" label="名称" min-width="220" />
        <el-table-column prop="status" label="状态" width="120" />
        <el-table-column prop="updatedAt" label="更新时间" min-width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default>
            <el-button link type="primary">编辑</el-button>
            <el-button link type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
