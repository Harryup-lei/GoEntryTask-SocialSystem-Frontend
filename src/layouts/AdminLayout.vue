<script setup lang="ts">
import {
  Bell,
  DataAnalysis,
  Menu,
  Monitor,
  Operation,
  Setting,
  Tickets,
} from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
const route = useRoute()

const breadcrumbs = computed(() => {
  const meta = route.meta.breadcrumb
  return Array.isArray(meta) ? meta : ['工作台']
})

const menuItems = [
  { path: '/', label: '工作台', icon: Monitor },
  { path: '/examples', label: '示例列表', icon: Operation },
  { path: '/logs', label: '日志中心', icon: DataAnalysis },
  { path: '/settings', label: '系统设置', icon: Setting },
]
</script>

<template>
  <el-container class="app-shell">
    <el-aside class="shell-sidebar" :class="{ 'shell-sidebar--collapsed': ui.sidebarCollapsed }">
      <div class="brand">
        <div class="brand__mark">GE</div>
        <div v-show="!ui.sidebarCollapsed">
          <span class="brand__title">GoEntryTask</span>
          <span class="brand__sub">Backend Console</span>
        </div>
      </div>

      <div class="menu-panel">
        <el-menu :default-active="route.path" :collapse="ui.sidebarCollapsed" router>
          <el-menu-item
            v-for="item in menuItems"
            :key="item.path"
            :index="item.path"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </el-menu-item>
        </el-menu>
      </div>

      <div v-show="!ui.sidebarCollapsed" class="sidebar-card">
        <div class="sidebar-card__label">当前工作区</div>
        <div class="sidebar-card__title">{{ ui.activeWorkspace }}</div>
        <div class="sidebar-card__desc">
          示例、日志、配置统一收敛在一个视图里，方便快速切换。
        </div>
      </div>

      <div v-show="!ui.sidebarCollapsed" class="sidebar-card">
        <div class="sidebar-card__label">界面状态</div>
        <div class="sidebar-card__title">{{ ui.statusLabel }}</div>
        <div class="sidebar-card__desc">侧边栏可折叠，桌面与小屏都能保持清爽。</div>
      </div>
    </el-aside>

    <el-main class="shell-main">
      <header class="shell-header">
        <div class="shell-header__left">
          <el-button circle :icon="Menu" class="ghost-button" @click="ui.toggleSidebar()" />
          <div>
            <div class="surface-card__title">管理后台</div>
            <div class="surface-card__sub">
              <el-breadcrumb separator="/">
                <el-breadcrumb-item
                  v-for="item in breadcrumbs"
                  :key="item"
                >
                  {{ item }}
                </el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </div>
        </div>

        <div class="shell-header__right">
          <el-input
            class="shell-search"
            placeholder="搜索示例、日志、配置"
            size="large"
            clearable
          >
            <template #prefix>
              <el-icon><Tickets /></el-icon>
            </template>
          </el-input>

          <el-badge :value="3" class="full-width">
            <el-button circle :icon="Bell" class="ghost-button" />
          </el-badge>

          <el-button class="soft-button" round>新增示例</el-button>
        </div>
      </header>

      <router-view />
    </el-main>
  </el-container>
</template>
