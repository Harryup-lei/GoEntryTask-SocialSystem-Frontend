<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import { socialApi, type FollowListItem } from '@/api/social'
import UserTile from '@/components/UserTile.vue'

const router = useRouter()
const list = ref<FollowListItem[]>([])
const loading = ref(false)
const pageNo = ref(1)
const pageSize = ref(10)
const total = ref(0)
const message = ref('')

async function handlePageChange(value: number) {
  pageNo.value = value
  await loadFollowers()
}

async function loadFollowers() {
  loading.value = true
  message.value = ''
  try {
    const result = await socialApi.getFollowers(pageNo.value, pageSize.value)
    list.value = result.list ?? []
    total.value = result.total ?? 0
    pageNo.value = result.pageno ?? pageNo.value
    pageSize.value = result.count ?? pageSize.value
  } catch (error) {
    message.value = error instanceof Error ? error.message : '加载失败'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadFollowers()
})
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">关注我的人</div>
        <h2>查看当前账号的粉丝列表</h2>
      </div>
      <div class="section-head__actions">
        <el-button class="ghost-button" round @click="loadFollowers()">刷新</el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="user-grid">
      <UserTile
        v-for="item in list"
        :key="item.user_id"
        :title="item.nickname || '匿名用户'"
        :avatar="item.avatar"
        :meta="`${item.follower_count ?? 0} 个关注者 · ${item.followed_at || '未知时间'}`"
      >
        <template #actions>
          <el-button size="small" class="ghost-button" round @click="router.push(`/app/users/${item.user_id}`)">
            查看主页
          </el-button>
        </template>
      </UserTile>
    </section>

    <div class="section-footer">
      <el-pagination
        background
        layout="prev, pager, next, jumper"
        :total="total"
        :page-size="pageSize"
        :current-page="pageNo"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>
