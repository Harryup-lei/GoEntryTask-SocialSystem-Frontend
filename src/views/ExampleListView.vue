<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { getExampleList, type ExampleUser } from '@/api/example'

const keyword = ref('')
const pageNo = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)
const errorText = ref('')
const rows = ref<ExampleUser[]>([])

const pageTitle = computed(() =>
  keyword.value ? `筛选：${keyword.value}` : '全部示例数据',
)

async function loadList() {
  loading.value = true
  errorText.value = ''

  try {
    const result = await getExampleList({
      username: keyword.value.trim() || undefined,
      count: pageSize.value,
      pageno: pageNo.value,
    })

    rows.value = result.list
    total.value = result.total
    pageSize.value = result.count
    pageNo.value = result.pageno
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '请求失败'
    rows.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pageNo.value = 1
  void loadList()
}

function handleReset() {
  keyword.value = ''
  pageNo.value = 1
  void loadList()
}

function handlePageChange(nextPage: number) {
  pageNo.value = nextPage
  void loadList()
}

function handleSizeChange(nextSize: number) {
  pageSize.value = nextSize
  pageNo.value = 1
  void loadList()
}

onMounted(() => {
  void loadList()
})
</script>

<template>
  <div class="page">
    <section class="section-toolbar">
      <div>
        <div class="surface-card__title">示例列表</div>
        <div class="surface-card__sub">{{ pageTitle }}</div>
      </div>
      <div class="section-toolbar__group">
        <el-input
          v-model="keyword"
          placeholder="按 username 查询"
          clearable
          style="width: 240px"
          @keyup.enter="handleSearch"
        />
        <el-button class="ghost-button" round @click="handleReset">重置</el-button>
        <el-button class="soft-button" round @click="handleSearch">查询</el-button>
      </div>
    </section>

    <el-alert
      v-if="errorText"
      :title="errorText"
      type="error"
      show-icon
      :closable="false"
    />

    <el-card class="surface-card table-shell" shadow="never">
      <el-table :data="rows" v-loading="loading" empty-text="没有找到匹配的记录">
        <el-table-column prop="id" label="ID" width="100" />
        <el-table-column prop="username" label="用户名" min-width="220" />
      </el-table>

      <div class="section-toolbar" style="margin-top: 16px; margin-bottom: 0">
        <div class="surface-card__sub">总计 {{ total }} 条记录</div>
        <el-pagination
          background
          layout="prev, pager, next, sizes, jumper"
          :current-page="pageNo"
          :page-size="pageSize"
          :page-sizes="[5, 10, 20, 50]"
          :total="total"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>
