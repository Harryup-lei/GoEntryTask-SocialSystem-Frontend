<script setup lang="ts">
defineProps<{
  avatar?: string
  title: string
  subtitle?: string
  meta?: string
  badge?: string
}>()
</script>

<template>
  <article class="user-tile">
    <el-avatar :size="48" :src="avatar || '/default_avatar.png'" class="user-tile__avatar">
      {{ title.slice(0, 1) }}
    </el-avatar>

    <div class="user-tile__body">
      <div class="user-tile__head">
        <div class="user-tile__title">{{ title }}</div>
        <el-tag v-if="badge" size="small" effect="light" class="tag-soft">{{ badge }}</el-tag>
      </div>
      <div v-if="subtitle" class="user-tile__subtitle">{{ subtitle }}</div>
      <div v-if="meta" class="user-tile__meta">{{ meta }}</div>
      <div class="user-tile__actions">
        <slot name="actions" />
      </div>
    </div>
  </article>
</template>

