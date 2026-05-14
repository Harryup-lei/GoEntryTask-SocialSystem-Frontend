<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { socialApi } from '@/api/social'
import UserTile from '@/components/UserTile.vue'

const route = useRoute()
const router = useRouter()
const userId = computed(() => Number(route.params.id || 0))

const list = ref<any[]>([])
const loading = ref(false)
const message = ref('')
const pageNo = ref(1)
const pageSize = ref(10)
const total = ref(0)

async function handlePageChange(value: number) {
  pageNo.value = value
  await loadFollowing()
}

async function loadFollowing() {
  if (!userId.value) {
    message.value = '请输入他人的用户 ID'
    return
  }
  loading.value = true
  message.value = ''
  try {
    const result = await socialApi.getOthersFollowing(userId.value, pageNo.value, pageSize.value)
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
  void loadFollowing()
})

watch(
  () => route.params.id,
  () => {
    pageNo.value = 1
    void loadFollowing()
  },
)
</script>

<template>
  <div class="page">
    <section class="section-head">
      <div>
        <div class="eyebrow">Ta 的关注列表</div>
        <h2>查看指定用户关注了谁</h2>
      </div>
      <div class="section-head__actions">
        <el-input :model-value="String(route.params.id || '')" disabled style="width: 160px" />
        <el-button class="ghost-button" round @click="router.back()">返回</el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="user-grid">
      <UserTile
        v-for="item in list"
        :key="item.user_id"
        :title="item.nickname || '匿名用户'"
        :avatar="item.avatar"
        :meta="`${item.follower_count ?? 0} 个关注者 · ${item.followed_at || ''}`"
      >
        <template #actions>
          <el-button size="small" class="soft-button" round @click="router.push(`/app/users/${item.user_id}`)">
            详情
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
