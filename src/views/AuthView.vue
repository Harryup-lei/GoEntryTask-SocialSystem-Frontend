<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { socialApi } from '@/api/social'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const activeTab = ref('login')
const errorText = ref('')
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
})

const registerForm = reactive({
  username: '',
  nickname: '',
  email: '',
  password: '',
  password_confirmation: '',
})

const verifyForm = reactive({
  token: (route.query.token as string) || '',
})

const resendForm = reactive({
  old_token: '',
})

const redirectPath = computed(() => (route.query.redirect as string) || '/app/home')

async function handleLogin() {
  loading.value = true
  errorText.value = ''
  try {
    await auth.login({ ...loginForm })
    await router.replace(redirectPath.value)
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '登录失败'
  } finally {
    loading.value = false
  }
}

async function handleRegister() {
  loading.value = true
  errorText.value = ''
  try {
    await auth.register({ ...registerForm })
    activeTab.value = 'login'
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '注册失败'
  } finally {
    loading.value = false
  }
}

async function handleVerify() {
  loading.value = true
  errorText.value = ''
  try {
    await socialApi.verifyEmail({ token: verifyForm.token })
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '验证失败'
  } finally {
    loading.value = false
  }
}

async function handleResend() {
  loading.value = true
  errorText.value = ''
  try {
    await socialApi.resendEmail({ old_token: resendForm.old_token })
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '重发失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-card">
    <el-alert
      v-if="errorText"
      :title="errorText"
      type="error"
      :closable="false"
      show-icon
      class="auth-alert"
    />

    <el-tabs v-model="activeTab" class="auth-tabs">
      <el-tab-pane label="登录" name="login">
        <div class="auth-form">
          <label class="field">
            <span>用户名</span>
            <el-input v-model="loginForm.username" placeholder="输入用户名" />
          </label>
          <label class="field">
            <span>密码</span>
            <el-input v-model="loginForm.password" type="password" show-password placeholder="输入密码" />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="handleLogin">
            登录
          </el-button>
        </div>
      </el-tab-pane>

      <el-tab-pane label="注册" name="register">
        <div class="auth-form">
          <label class="field">
            <span>用户名</span>
            <el-input v-model="registerForm.username" placeholder="6-20 位字母或数字" />
          </label>
          <label class="field">
            <span>昵称</span>
            <el-input v-model="registerForm.nickname" placeholder="展示昵称" />
          </label>
          <label class="field">
            <span>邮箱</span>
            <el-input v-model="registerForm.email" placeholder="name@example.com" />
          </label>
          <label class="field">
            <span>密码</span>
            <el-input v-model="registerForm.password" type="password" show-password />
          </label>
          <label class="field">
            <span>确认密码</span>
            <el-input
              v-model="registerForm.password_confirmation"
              type="password"
              show-password
            />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="handleRegister">
            注册
          </el-button>
        </div>
      </el-tab-pane>

      <el-tab-pane label="邮箱验证" name="verify">
        <div class="auth-form">
          <label class="field">
            <span>token</span>
            <el-input v-model="verifyForm.token" placeholder="邮件中的 token" />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="handleVerify">
            验证邮箱
          </el-button>
        </div>
      </el-tab-pane>

      <el-tab-pane label="重发验证" name="resend">
        <div class="auth-form">
          <label class="field">
            <span>旧 token</span>
            <el-input v-model="resendForm.old_token" placeholder="上一次验证 token" />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="handleResend">
            重发验证邮件
          </el-button>
        </div>
      </el-tab-pane>
    </el-tabs>

    <div class="auth-card__footer">
      <span>如果已登录，系统会自动进入首页。</span>
    </div>
  </div>
</template>
