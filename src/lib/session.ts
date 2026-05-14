export interface SocialSession {
  accessToken: string
  refreshToken: string
  userId: number
  username: string
  nickname: string
  avatar: string
  email?: string
  isEmailVerified?: number
  followerCount?: number
  status?: number
  expiresIn?: number
}

const SESSION_KEY = 'goentrytask_social_session'

export function loadSession(): SocialSession | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as SocialSession
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function saveSession(session: SocialSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getAccessToken() {
  return loadSession()?.accessToken ?? ''
}

export function getRefreshToken() {
  return loadSession()?.refreshToken ?? ''
}

