<script setup lang="ts">
import { ref } from 'vue'

import { socialApi } from '@/api/social'

const username = ref('')
const exampleData = ref<any>(null)
const loading = ref(false)
const message = ref('')

const endpoints = [
  'POST /api/v2/social/auth/register',
  'GET /api/v2/social/auth/verify_email',
  'POST /api/v2/social/auth/resend_verification',
  'POST /api/v2/social/auth/login',
  'POST /api/v2/social/auth/refresh_token',
  'GET /api/v2/social/users/me/get_profile',
  'POST /api/v2/social/users/me/update_profile',
  'POST /api/v2/social/users/me/update_password',
  'POST /api/v2/social/users/follow',
  'POST /api/v2/social/users/unfollow',
  'GET /api/v2/social/users/me/follow_me',
  'GET /api/v2/social/users/get_others_profile',
  'GET /api/v2/social/users/get_others_follow_list',
  'GET /api/v2/social/users/discover_user',
  'GET /api/v2/get_example_list',
]

async function loadExample() {
  loading.value = true
  message.value = ''
  try {
    exampleData.value = await socialApi.exampleList(username.value || undefined, 10, 1)
  } catch (error) {
    message.value = error instanceof Error ? error.message : '加载失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">接口总览</div>
        <h2>后端已适配接口清单</h2>
      </div>
      <div class="section-head__actions">
        <el-input v-model="username" placeholder="example username" style="width: 220px" />
        <el-button class="soft-button" round :loading="loading" @click="loadExample()">拉取示例列表</el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="endpoint-grid">
      <div v-for="item in endpoints" :key="item" class="endpoint-card">
        <div class="endpoint-card__method">{{ item.split(' ')[0] }}</div>
        <div class="endpoint-card__path">{{ item.split(' ').slice(1).join(' ') }}</div>
      </div>
    </section>

    <el-card class="surface-card" shadow="never">
      <div class="surface-card__head">
        <div>
          <div class="surface-card__title">示例接口响应</div>
          <div class="surface-card__sub">仍然适配后端模板里的 example_list</div>
        </div>
      </div>

      <pre class="code-block">{{ exampleData || '点击按钮拉取数据' }}</pre>
    </el-card>
  </div>
</template>

