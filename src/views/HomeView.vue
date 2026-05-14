<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const stats = computed(() => [
  { label: '关注我的人', value: String(auth.me?.followerCount ?? 0), desc: '来自 my profile' },
  { label: '邮箱状态', value: auth.me?.isEmailVerified ? '已验证' : '未验证', desc: '注册后可验证邮箱' },
  { label: '账号状态', value: auth.me?.status === 1 ? '正常' : '待确认', desc: '后端状态字段 status' },
])
</script>

<template>
  <div class="page">
    <section class="hero-panel hero-panel--social">
      <div>
        <div class="eyebrow">首页</div>
        <h1>连接、发现、关注，围绕真实用户关系构建社交前端</h1>
        <p>
          当前前端已经按后端现有接口对齐：登录、注册、邮箱验证、更新资料、关注/取消关注、发现用户和查看他人主页。
        </p>

        <div class="hero-actions">
          <el-button class="soft-button" round @click="router.push('/app/discover')">发现用户</el-button>
          <el-button class="ghost-button" round @click="router.push('/app/profile')">编辑资料</el-button>
        </div>
      </div>

      <div class="hero-stack">
        <div class="hero-stack__card">
          <div class="hero-stack__label">当前账号</div>
          <div class="hero-stack__title">{{ auth.me?.nickname || '未登录' }}</div>
          <div class="hero-stack__meta">@{{ auth.me?.username || 'guest' }}</div>
        </div>

        <div class="hero-stack__grid">
          <div v-for="item in stats" :key="item.label" class="mini-stat">
            <div class="mini-stat__label">{{ item.label }}</div>
            <div class="mini-stat__value">{{ item.value }}</div>
            <div class="mini-stat__desc">{{ item.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-grid page-grid--3">
      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">快速入口</div>
            <div class="surface-card__sub">围绕社交关系链的常用页面</div>
          </div>
        </div>
        <div class="shortcut-grid">
          <button class="shortcut-card" @click="router.push('/app/discover')">
            <span>发现用户</span>
            <small>Cursor 分页</small>
          </button>
          <button class="shortcut-card" @click="router.push('/app/followers')">
            <span>关注我的人</span>
            <small>分页列表</small>
          </button>
          <button class="shortcut-card" @click="router.push('/app/profile')">
            <span>我的资料</span>
            <small>更新资料 / 密码</small>
          </button>
          <button class="shortcut-card" @click="router.push('/app/dev/apis')">
            <span>接口总览</span>
            <small>覆盖所有后端接口</small>
          </button>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">产品说明</div>
            <div class="surface-card__sub">前端已改成社交系统，不再是后台模板风格</div>
          </div>
        </div>
        <div class="stack-copy">
          <p>1. 登录/注册/邮箱验证独立成完整认证流程。</p>
          <p>2. 发现用户页使用 cursor 分页，适配 Redis 扫描结果。</p>
          <p>3. 个人页支持资料更新和密码修改。</p>
          <p>4. 他人主页可查看 follow 状态并执行关注/取消关注。</p>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">运行状态</div>
            <div class="surface-card__sub">auth store + 统一 API 包装</div>
          </div>
        </div>
        <div class="stack-copy">
          <p>会话持久化到本地存储。</p>
          <p>请求会自动携带 Bearer token 和 cookie。</p>
          <p>后端 retcode 非 0 时统一抛错并显示到页面。</p>
        </div>
      </el-card>
    </section>
  </div>
</template>

