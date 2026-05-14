<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

import { socialApi } from '@/api/social'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const profile = ref<any>(null)
const loading = ref(false)
const message = ref('')

const updateForm = reactive({
  nickname: '',
  avatar: '',
})

const passwordForm = reactive({
  old_password: '',
  new_password: '',
  new_password_confirmation: '',
})

const verifyForm = reactive({
  token: '',
})

const resendForm = reactive({
  old_token: '',
})

async function loadProfile() {
  loading.value = true
  message.value = ''
  try {
    profile.value = await socialApi.getMeProfile()
    updateForm.nickname = profile.value.nickname || ''
    updateForm.avatar = profile.value.avatar || ''
    await auth.syncProfile()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '加载失败'
  } finally {
    loading.value = false
  }
}

async function saveProfile() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.updateMeProfile({ nickname: updateForm.nickname, avatar: updateForm.avatar })
    await loadProfile()
    message.value = '资料已更新'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '更新失败'
  } finally {
    loading.value = false
  }
}

async function savePassword() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.updatePassword({ ...passwordForm })
    message.value = '密码已更新，建议重新登录'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '更新失败'
  } finally {
    loading.value = false
  }
}

async function verifyEmail() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.verifyEmail({ token: verifyForm.token })
    message.value = '邮箱验证成功'
    await loadProfile()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '验证失败'
  } finally {
    loading.value = false
  }
}

async function resendEmail() {
  loading.value = true
  message.value = ''
  try {
    await socialApi.resendEmail({ old_token: resendForm.old_token })
    message.value = '已重发验证邮件'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '重发失败'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadProfile()
})
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">我的资料</div>
        <h2>更新头像、昵称、邮箱验证和密码</h2>
      </div>
      <div class="section-head__actions">
        <el-button class="ghost-button" round @click="loadProfile()">刷新</el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="page-grid page-grid--2">
      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">资料编辑</div>
            <div class="surface-card__sub">对齐后端 update_profile 接口</div>
          </div>
        </div>

        <div class="auth-form">
          <label class="field">
            <span>昵称</span>
            <el-input v-model="updateForm.nickname" />
          </label>
          <label class="field">
            <span>头像地址</span>
            <el-input v-model="updateForm.avatar" placeholder="/default_avatar.png 或外链地址" />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="saveProfile()">
            保存资料
          </el-button>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">安全设置</div>
            <div class="surface-card__sub">对齐 update_password / verify_email / resend_verification</div>
          </div>
        </div>

        <div class="auth-form">
          <label class="field">
            <span>旧密码</span>
            <el-input v-model="passwordForm.old_password" type="password" show-password />
          </label>
          <label class="field">
            <span>新密码</span>
            <el-input v-model="passwordForm.new_password" type="password" show-password />
          </label>
          <label class="field">
            <span>确认新密码</span>
            <el-input v-model="passwordForm.new_password_confirmation" type="password" show-password />
          </label>
          <el-button class="ghost-button full-width" round :loading="loading" @click="savePassword()">
            修改密码
          </el-button>

          <div class="divider-line" />

          <label class="field">
            <span>邮箱验证 token</span>
            <el-input v-model="verifyForm.token" />
          </label>
          <el-button class="soft-button full-width" round :loading="loading" @click="verifyEmail()">
            验证邮箱
          </el-button>

          <label class="field">
            <span>重发验证的 old token</span>
            <el-input v-model="resendForm.old_token" />
          </label>
          <el-button class="ghost-button full-width" round :loading="loading" @click="resendEmail()">
            重发验证邮件
          </el-button>
        </div>
      </el-card>
    </section>

    <section class="profile-summary">
      <UserTile
        :title="profile?.nickname || auth.me?.nickname || '未登录'"
        :avatar="profile?.avatar || auth.me?.avatar"
        :meta="`${profile?.email || auth.me?.email || '无邮箱'} · ${profile?.follower_count ?? 0} 个关注者`"
        badge="当前账号"
      />
    </section>
  </div>
</template>

