<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { socialApi } from '@/api/social'

const route = useRoute()
const router = useRouter()

const token = ref((route.query.token as string) || '')
const loading = ref(false)
const message = ref('')

const resend = reactive({
  old_token: '',
})

const hasToken = computed(() => Boolean(token.value))

async function handleVerify() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.verifyEmail({ token: token.value })
    message.value = '邮箱验证成功，可以返回登录页。'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '验证失败'
  } finally {
    loading.value = false
  }
}

async function handleResend() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.resendEmail({ old_token: resend.old_token })
    message.value = '已发送新的验证邮件。'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '重发失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-card">
    <div class="surface-card__title">邮箱验证</div>
    <div class="surface-card__sub">直接调用后端验证接口，或输入旧 token 重发验证邮件。</div>

    <div class="auth-form" style="margin-top: 18px">
      <label class="field">
        <span>token</span>
        <el-input v-model="token" placeholder="来自邮件链接的 token" />
      </label>
      <el-button class="soft-button full-width" round :loading="loading" :disabled="!hasToken" @click="handleVerify">
        验证邮箱
      </el-button>
      <label class="field">
        <span>旧 token</span>
        <el-input v-model="resend.old_token" placeholder="重发验证所需 old_token" />
      </label>
      <el-button class="ghost-button full-width" round :loading="loading" @click="handleResend">
        重发验证邮件
      </el-button>
      <el-alert v-if="message" :title="message" type="info" :closable="false" />
      <el-button text @click="router.push('/auth')">返回登录页</el-button>
    </div>
  </div>
</template>

