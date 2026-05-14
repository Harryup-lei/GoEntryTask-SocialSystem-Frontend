<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const message = ref('')

const settingsForm = reactive({
  accent: 'teal',
  density: 'balanced',
})

onMounted(() => {
  void auth.syncProfile()
})
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">账号设置</div>
        <h2>页面密度和主题偏好</h2>
      </div>
    </section>

    <el-card class="surface-card" shadow="never">
      <div class="surface-card__head">
        <div>
          <div class="surface-card__title">本地偏好</div>
          <div class="surface-card__sub">保持一个统一的社交视觉风格</div>
        </div>
      </div>

      <div class="auth-form">
        <label class="field">
          <span>主色</span>
          <el-select v-model="settingsForm.accent">
            <el-option label="青绿" value="teal" />
            <el-option label="深蓝" value="blue" />
          </el-select>
        </label>
        <label class="field">
          <span>密度</span>
          <el-select v-model="settingsForm.density">
            <el-option label="舒展" value="loose" />
            <el-option label="均衡" value="balanced" />
            <el-option label="紧凑" value="dense" />
          </el-select>
        </label>
      </div>
    </el-card>

    <div v-if="message" class="section-footer__muted">{{ message }}</div>
  </div>
</template>
