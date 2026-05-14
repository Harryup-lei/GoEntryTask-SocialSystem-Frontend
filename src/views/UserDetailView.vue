<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { socialApi, type OthersFollowingResponse, type OthersProfileResponse } from '@/api/social'
import UserTile from '@/components/UserTile.vue'

const route = useRoute()
const router = useRouter()
const profile = ref<OthersProfileResponse | null>(null)
const following = ref<OthersFollowingResponse['list']>([])
const loading = ref(false)
const pageNo = ref(1)
const pageSize = ref(8)
const total = ref(0)
const message = ref('')

const userId = computed(() => Number(route.params.id || 0))
const followStatusLabel = computed(() => {
  switch (profile.value?.follow_status) {
    case 1:
      return '已关注'
    case 2:
      return '未关注'
    case 3:
      return '对方关注了你'
    case 4:
      return '互相关注'
    default:
      return '未知'
  }
})

async function loadDetail() {
  if (!userId.value) return
  loading.value = true
  message.value = ''
  try {
    profile.value = await socialApi.getOthersProfile(userId.value)
    const result = await socialApi.getOthersFollowing(userId.value, pageNo.value, pageSize.value)
    following.value = result.list ?? []
    total.value = result.total ?? 0
  } catch (error) {
    message.value = error instanceof Error ? error.message : '加载失败'
  } finally {
    loading.value = false
  }
}

async function toggleFollow() {
  if (!userId.value || !profile.value) return
  try {
    if (profile.value.follow_status === 1 || profile.value.follow_status === 4) {
      await socialApi.unfollowUser({ followee_id: userId.value })
    } else {
      await socialApi.followUser({ followee_id: userId.value })
    }
    await loadDetail()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '操作失败'
  }
}

async function handlePageChange(value: number) {
  pageNo.value = value
  await loadDetail()
}

onMounted(() => {
  void loadDetail()
})

watch(
  () => route.params.id,
  () => {
    pageNo.value = 1
    void loadDetail()
  },
)
</script>

<template>
  <div class="page">
    <section class="detail-hero">
      <el-avatar :size="72" :src="profile?.avatar || '/default_avatar.png'">
        {{ profile?.nickname?.slice(0, 1) || 'U' }}
      </el-avatar>
      <div class="detail-hero__body">
        <div class="eyebrow">用户详情</div>
        <h2>{{ profile?.nickname || '用户' }}</h2>
        <div class="detail-hero__meta">关注数 {{ profile?.follower_count ?? 0 }} · {{ followStatusLabel }}</div>
      </div>
      <div class="detail-hero__actions">
        <el-button class="ghost-button" round @click="router.back()">返回</el-button>
        <el-button class="soft-button" round @click="toggleFollow()">
          {{ profile?.follow_status === 1 || profile?.follow_status === 4 ? '取消关注' : '关注TA' }}
        </el-button>
      </div>
    </section>

    <el-alert v-if="message" :title="message" type="info" :closable="false" show-icon />

    <section class="page-grid page-grid--2">
      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">Ta 的关注列表</div>
            <div class="surface-card__sub">对齐后端 get_others_follow_list 接口</div>
          </div>
        </div>

        <div class="user-list">
          <UserTile
            v-for="item in following"
            :key="item.user_id"
            :title="item.nickname || '匿名用户'"
            :avatar="item.avatar"
            :meta="`${item.follower_count ?? 0} 个关注者 · ${item.followed_at || ''}`"
          >
            <template #actions>
              <el-button size="small" class="ghost-button" round @click="router.push(`/app/users/${item.user_id}`)">
                查看主页
              </el-button>
            </template>
          </UserTile>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">动作说明</div>
            <div class="surface-card__sub">follow_status 会驱动按钮状态</div>
          </div>
        </div>
        <div class="stack-copy">
          <p>1 = 我关注了 Ta</p>
          <p>2 = 互不关注</p>
          <p>3 = Ta 关注了我</p>
          <p>4 = 互相关注</p>
        </div>
        <div class="section-footer">
          <el-pagination
            background
            layout="prev, pager, next"
            :total="total"
            :page-size="pageSize"
            :current-page="pageNo"
            @current-change="handlePageChange"
          />
        </div>
      </el-card>
    </section>
  </div>
</template>
