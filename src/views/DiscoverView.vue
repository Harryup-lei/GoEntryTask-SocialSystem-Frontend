<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import { socialApi, type DiscoverItem } from '@/api/social'
import UserTile from '@/components/UserTile.vue'

const router = useRouter()
const items = ref<DiscoverItem[]>([])
const loading = ref(false)
const cursor = ref(0)
const hasMore = ref(false)
const message = ref('')

async function loadMore(reset = false) {
  loading.value = true
  message.value = ''
  try {
    const result = await socialApi.discoverUsers(reset ? 0 : cursor.value, 12)
    if (reset) {
      items.value = result.list ?? []
    } else {
      items.value = [...items.value, ...(result.list ?? [])]
    }
    hasMore.value = Boolean(result.has_more)
    cursor.value = result.next_cursor ?? cursor.value
  } catch (error) {
    message.value = error instanceof Error ? error.message : '加载失败'
  } finally {
    loading.value = false
  }
}

async function followUser(userId?: number) {
  if (!userId) return
  try {
    await socialApi.followUser({ followee_id: userId })
    message.value = '已发送关注请求'
  } catch (error) {
    message.value = error instanceof Error ? error.message : '关注失败'
  }
}

onMounted(() => {
  void loadMore(true)
})
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">发现</div>
        <h2>发现可能感兴趣的人</h2>
      </div>
      <div class="section-head__actions">
        <el-button class="ghost-button" round @click="loadMore(true)">刷新</el-button>
        <el-button class="soft-button" round @click="router.push('/app/profile')">查看我的资料</el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="user-grid">
      <UserTile
        v-for="item in items"
        :key="item.user_id"
        :title="item.nickname || '匿名用户'"
        :avatar="item.avatar"
        :meta="`${item.follower_count ?? 0} 个关注者`"
        badge="推荐"
      >
        <template #actions>
          <el-button size="small" class="ghost-button" round @click="router.push(`/app/users/${item.user_id}`)">
            查看主页
          </el-button>
          <el-button size="small" class="soft-button" round @click="followUser(item.user_id)">
            关注
          </el-button>
        </template>
      </UserTile>
    </section>

    <div class="section-footer">
      <el-button v-if="hasMore" class="soft-button" round :loading="loading" @click="loadMore()">
        加载更多
      </el-button>
      <span v-else class="section-footer__muted">已经没有更多用户了</span>
    </div>
  </div>
</template>
