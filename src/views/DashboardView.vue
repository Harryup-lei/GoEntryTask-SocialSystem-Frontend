<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import { getExampleList, type ExampleUser } from '@/api/example'

const router = useRouter()
const loading = ref(true)
const errorText = ref('')
const total = ref(0)
const pageSize = ref(4)
const pageNo = ref(1)
const preview = ref<ExampleUser[]>([])

const metrics = computed(() => [
  { label: '示例总数', value: String(total.value), delta: '来自真实接口', trend: 'up' },
  { label: '当前页', value: String(pageNo.value), delta: `每页 ${pageSize.value} 条`, trend: 'up' },
  { label: '本页数量', value: String(preview.value.length), delta: '已完成加载', trend: 'up' },
  { label: '接口状态', value: loading.value ? '加载中' : '正常', delta: errorText.value || 'cookie 已携带', trend: loading.value ? 'down' : 'up' },
])

async function loadDashboard() {
  loading.value = true
  errorText.value = ''

  try {
    const result = await getExampleList({ count: pageSize.value, pageno: pageNo.value })
    total.value = result.total
    pageSize.value = result.count
    pageNo.value = result.pageno
    preview.value = result.list
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '加载失败'
    preview.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadDashboard()
})

const activity = [
  { label: '后端返回 `retcode=0` 时前端直接读取 `data`', time: '现在', tone: 'success' },
  { label: 'cookie 通过 `credentials: include` 自动回传', time: '刚刚', tone: 'info' },
  { label: '分页参数使用 `count` 和 `pageno`', time: '刚刚', tone: 'warn' },
]
</script>

<template>
  <div class="page">
    <section class="hero-panel">
      <div>
        <div class="eyebrow">系统概览</div>
        <h1>把示例列表、日志和配置放在同一个节奏里</h1>
        <p>
          这是一个偏后台管理型的 Vue3 + Element Plus 骨架，当前已经接入
          `goentrytask_template` 的示例列表接口，并保留了更轻的圆角、阴影和留白。
        </p>

        <div class="hero-actions">
          <el-button class="soft-button" round @click="router.push('/examples')">
            查看示例列表
          </el-button>
          <el-button class="ghost-button" round @click="loadDashboard">刷新概览</el-button>
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-visual__top">
          <div class="hero-visual__title">接口运行面板</div>
          <div class="status-chip">
            <span class="status-dot" />
            {{ loading ? '加载中' : '稳定运行' }}
          </div>
        </div>

        <div v-if="loading" class="control-grid">
          <div v-for="index in 4" :key="index" class="control-tile">
            <el-skeleton animated :rows="2" />
          </div>
        </div>

        <div v-else class="control-grid">
          <div class="control-tile">
            <div class="control-tile__label">最新用户</div>
            <div class="control-tile__value">
              {{ preview[0]?.username ?? '暂无' }}
            </div>
            <div class="control-tile__desc">来自 `/api/v2/get_example_list`</div>
          </div>
          <div class="control-tile">
            <div class="control-tile__label">示例总数</div>
            <div class="control-tile__value">{{ total }}</div>
            <div class="control-tile__desc">后端分页返回的总记录数</div>
          </div>
          <div class="control-tile">
            <div class="control-tile__label">当前页码</div>
            <div class="control-tile__value">{{ pageNo }}</div>
            <div class="control-tile__desc">查询参数 `pageno`</div>
          </div>
          <div class="control-tile">
            <div class="control-tile__label">每页数量</div>
            <div class="control-tile__value">{{ pageSize }}</div>
            <div class="control-tile__desc">查询参数 `count`</div>
          </div>
        </div>

        <div v-if="errorText" class="hint-box" style="margin-top: 2px">
          <div class="hint-box__title">接口状态异常</div>
          <div class="hint-box__text">{{ errorText }}</div>
        </div>

        <div v-else class="list-stack">
          <div v-for="item in preview" :key="item.id" class="list-item">
            <div class="list-item__row">
              <div class="list-item__name">{{ item.username }}</div>
              <div class="list-item__meta mono">ID {{ item.id }}</div>
            </div>
            <el-progress :percentage="Math.min(100, Math.round((item.id % 10) * 10))" :stroke-width="8" />
          </div>
        </div>
      </div>
    </section>

    <section class="metrics-grid">
      <el-card
        v-for="metric in metrics"
        :key="metric.label"
        class="metric-card"
        shadow="never"
      >
        <div class="metric-card__label">{{ metric.label }}</div>
        <div class="metric-card__value">{{ metric.value }}</div>
        <div class="metric-card__meta">
          <span>{{ metric.delta }}</span>
          <span
            class="metric-card__trend"
            :class="metric.trend === 'up' ? 'metric-card__trend--up' : 'metric-card__trend--down'"
          >
            {{ metric.trend === 'up' ? '上升' : '下降' }}
          </span>
        </div>
      </el-card>
    </section>

    <section class="section-grid">
      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">接口说明</div>
            <div class="surface-card__sub">当前前端已对齐后端模板中的示例列表接口</div>
          </div>
          <el-tag type="success" effect="light">已接入</el-tag>
        </div>

        <div class="list-stack">
          <div v-for="item in activity" :key="item.label" class="list-item">
            <div class="list-item__row">
              <div class="list-item__name">{{ item.label }}</div>
              <div class="list-item__meta">{{ item.time }}</div>
            </div>
            <div class="list-item__meta">前端请求包装层已接入 cookie 和 retcode 处理</div>
          </div>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">最近动态</div>
            <div class="surface-card__sub">保留必要的接口行为记录，方便后续继续对齐业务</div>
          </div>
        </div>

        <el-timeline class="list-stack">
          <el-timeline-item
            v-for="item in activity"
            :key="item.label"
            :type="item.tone === 'success' ? 'success' : item.tone === 'warn' ? 'warning' : 'primary'"
            :timestamp="item.time"
          >
            <div class="list-item" style="padding: 12px 14px">
              <div class="list-item__name">{{ item.label }}</div>
              <div class="list-item__meta">由前端请求包装层自动处理</div>
            </div>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </section>
  </div>
</template>
