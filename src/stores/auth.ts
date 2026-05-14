import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { socialApi, type LoginRequest, type RegisterRequest } from '@/api/social'
import { clearSession, loadSession, saveSession, type SocialSession } from '@/lib/session'

function mapSessionFromLogin(
  data: Awaited<ReturnType<typeof socialApi.login>>,
): SocialSession {
  return {
    accessToken: data.access_token ?? data.token,
    refreshToken: data.refresh_token ?? '',
    userId: data.user_id ?? 0,
    username: data.username,
    nickname: data.nickname,
    avatar: data.avatar || '/default_avatar.png',
    isEmailVerified: data.is_email_verified,
    expiresIn: data.expires_in,
  }
}

function mapSessionFromProfile(
  session: SocialSession,
  profile: Awaited<ReturnType<typeof socialApi.getMeProfile>>,
): SocialSession {
  return {
    ...session,
    userId: profile.user_id ?? session.userId,
    username: profile.username ?? session.username,
    nickname: profile.nickname ?? session.nickname,
    avatar: profile.avatar ?? session.avatar,
    email: profile.email ?? session.email,
    isEmailVerified: profile.is_email_verified ?? session.isEmailVerified,
    followerCount: profile.follower_count ?? session.followerCount,
    status: profile.status ?? session.status,
  }
}

export const useAuthStore = defineStore('auth', () => {
  const ready = ref(false)
  const hydrating = ref(false)
  const session = ref<SocialSession | null>(loadSession())

  const isAuthed = computed(() => Boolean(session.value?.accessToken))
  const me = computed(() => session.value)

  function persist(nextSession: SocialSession | null) {
    session.value = nextSession
    if (nextSession) {
      saveSession(nextSession)
    } else {
      clearSession()
    }
  }

  async function bootstrap() {
    if (ready.value || hydrating.value) {
      return
    }

    hydrating.value = true
    try {
      if (!session.value) {
        ready.value = true
        return
      }

      const profile = await socialApi.getMeProfile()
      persist(mapSessionFromProfile(session.value, profile))
    } catch {
      if (session.value?.refreshToken) {
        try {
          const refreshed = await socialApi.refreshToken({
            refresh_token: session.value.refreshToken,
          })
          const next = mapSessionFromLogin({
            access_token: refreshed.access_token ?? refreshed.token,
            refresh_token: refreshed.refresh_token ?? session.value.refreshToken,
            user_id: session.value.userId,
            username: session.value.username,
            nickname: session.value.nickname,
            avatar: session.value.avatar,
            is_email_verified: session.value.isEmailVerified ?? 0,
            token: refreshed.token,
            expires_in: refreshed.expires_in,
          })
          const profile = await socialApi.getMeProfile()
          persist(mapSessionFromProfile(next, profile))
        } catch {
          persist(null)
        }
      } else {
        persist(null)
      }
    } finally {
      ready.value = true
      hydrating.value = false
    }
  }

  async function login(payload: LoginRequest) {
    const data = await socialApi.login(payload)
    const next = mapSessionFromLogin(data)
    persist(next)
    try {
      const profile = await socialApi.getMeProfile()
      persist(mapSessionFromProfile(next, profile))
    } catch {
      // Keep the login session even if profile fetch fails.
    }
  }

  async function register(payload: RegisterRequest) {
    return socialApi.register(payload)
  }

  async function refresh() {
    if (!session.value?.refreshToken) {
      throw new Error('缺少 refresh token')
    }
    const refreshed = await socialApi.refreshToken({
      refresh_token: session.value.refreshToken,
    })
    const next = mapSessionFromLogin({
      access_token: refreshed.access_token ?? refreshed.token,
      refresh_token: refreshed.refresh_token ?? session.value.refreshToken,
      user_id: session.value.userId,
      username: session.value.username,
      nickname: session.value.nickname,
      avatar: session.value.avatar,
      is_email_verified: session.value.isEmailVerified ?? 0,
      token: refreshed.token,
      expires_in: refreshed.expires_in,
    })
    persist(next)
    return next
  }

  async function syncProfile() {
    if (!session.value) {
      return null
    }
    const profile = await socialApi.getMeProfile()
    const next = mapSessionFromProfile(session.value, profile)
    persist(next)
    return next
  }

  function logout() {
    persist(null)
  }

  return {
    bootstrap,
    hydrating,
    isAuthed,
    login,
    logout,
    me,
    ready,
    refresh,
    register,
    session,
    syncProfile,
  }
})

