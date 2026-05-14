import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

import AuthLayout from '@/layouts/AuthLayout.vue'
import SocialLayout from '@/layouts/SocialLayout.vue'
import AuthView from '@/views/AuthView.vue'
import DiscoverView from '@/views/DiscoverView.vue'
import EmailVerifyView from '@/views/EmailVerifyView.vue'
import FollowersView from '@/views/FollowersView.vue'
import HomeView from '@/views/HomeView.vue'
import ProfileView from '@/views/ProfileView.vue'
import SettingsView from '@/views/SettingsView.vue'
import UserDetailView from '@/views/UserDetailView.vue'
import UserFollowingView from '@/views/UserFollowingView.vue'
import DevApiView from '@/views/DevApiView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      redirect: '/app/home',
    },
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: '',
          name: 'auth',
          component: AuthView,
          meta: { title: '登录注册' },
        },
      ],
    },
    {
      path: '/verify-email',
      name: 'verify-email',
      component: AuthLayout,
      children: [
        {
          path: '',
          component: EmailVerifyView,
          meta: { title: '邮箱验证' },
        },
      ],
    },
    {
      path: '/app',
      component: SocialLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'home',
          name: 'home',
          component: HomeView,
          meta: { title: '首页' },
        },
        {
          path: 'discover',
          name: 'discover',
          component: DiscoverView,
          meta: { title: '发现' },
        },
        {
          path: 'profile',
          name: 'profile',
          component: ProfileView,
          meta: { title: '我的资料' },
        },
        {
          path: 'followers',
          name: 'followers',
          component: FollowersView,
          meta: { title: '关注我的人' },
        },
        {
          path: 'following/:id?',
          name: 'following',
          component: UserFollowingView,
          meta: { title: 'Ta 的关注列表' },
        },
        {
          path: 'users/:id',
          name: 'user-detail',
          component: UserDetailView,
          meta: { title: '用户详情' },
        },
        {
          path: 'settings',
          name: 'settings',
          component: SettingsView,
          meta: { title: '账号设置' },
        },
        {
          path: 'dev/apis',
          name: 'dev-apis',
          component: DevApiView,
          meta: { title: '接口总览' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/app/home',
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.bootstrap()

  const isAuthPage = to.path.startsWith('/auth') || to.path.startsWith('/verify-email')
  if (to.meta.requiresAuth && !auth.isAuthed) {
    return { path: '/auth', query: { redirect: to.fullPath } }
  }

  if (isAuthPage && auth.isAuthed) {
    return { path: '/app/home' }
  }

  if (to.meta.title) {
    document.title = `${to.meta.title} · GoEntryTask Social`
  } else {
    document.title = 'GoEntryTask Social'
  }

  return true
})

export default router

