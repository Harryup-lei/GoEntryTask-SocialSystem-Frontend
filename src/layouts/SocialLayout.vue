<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()

const navItems = [
  { path: '/app/home', label: '首页' },
  { path: '/app/discover', label: '发现' },
  { path: '/app/profile', label: '我的资料' },
  { path: '/app/followers', label: '关注我的人' },
  { path: '/app/dev/apis', label: '接口总览' },
]

const currentTitle = computed(() => route.meta.title || 'GoEntryTask Social')
</script>

<template>
  <div class="social-shell">
    <aside class="social-sidebar">
      <div class="social-brand">
        <div class="social-brand__mark">GE</div>
        <div>
          <div class="social-brand__name">GoEntryTask</div>
          <div class="social-brand__sub">Social Network</div>
        </div>
      </div>

      <nav class="social-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="social-nav__item"
          :class="{ 'is-active': route.path === item.path }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="social-identity">
        <div class="social-identity__label">当前账号</div>
        <div class="social-identity__row">
          <el-avatar :size="44" :src="auth.me?.avatar || '/default_avatar.png'">
            {{ auth.me?.nickname?.slice(0, 1) || 'G' }}
          </el-avatar>
          <div>
            <div class="social-identity__name">{{ auth.me?.nickname || '未登录' }}</div>
            <div class="social-identity__meta">@{{ auth.me?.username || 'guest' }}</div>
          </div>
        </div>
      </div>

      <el-button class="ghost-button full-width" round @click="auth.logout()">退出登录</el-button>
    </aside>

    <main class="social-main">
      <header class="social-topbar">
        <div>
          <div class="eyebrow">{{ currentTitle }}</div>
          <div class="social-topbar__title">社交系统前端</div>
        </div>
        <div class="social-topbar__actions">
          <el-button class="ghost-button" round @click="auth.syncProfile()">同步资料</el-button>
          <el-button class="soft-button" round @click="$router.push('/app/discover')">发现用户</el-button>
        </div>
      </header>

      <router-view />
    </main>

    <aside class="social-rail">
      <slot name="rail">
        <div class="rail-card">
          <div class="rail-card__label">账户状态</div>
          <div class="rail-card__value">
            {{ auth.me?.isEmailVerified ? '已验证' : '未验证' }}
          </div>
          <div class="rail-card__desc">
            {{ auth.me?.followerCount ?? 0 }} 人关注你
          </div>
        </div>

        <div class="rail-card">
          <div class="rail-card__label">登录会话</div>
          <div class="rail-card__value">{{ auth.me?.expiresIn ?? 0 }}s</div>
          <div class="rail-card__desc">access token 有效期</div>
        </div>
      </slot>
    </aside>
  </div>
</template>

