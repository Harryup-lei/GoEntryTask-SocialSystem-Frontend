import { requestJson } from './http'

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  user_id?: number
  username: string
  nickname: string
  avatar: string
  is_email_verified: number
  token: string
  access_token?: string
  refresh_token?: string
  expires_in?: number
}

export interface RegisterRequest {
  username: string
  nickname: string
  email: string
  password: string
  password_confirmation: string
}

export interface RegisterResponse {
  user_id?: number
  username?: string
  nickname?: string
  email?: string
  avatar?: string
  is_email_verified?: number
  status?: number
  follower_count?: number
}

export interface VerifyEmailRequest {
  token: string
}

export interface ResendEmailRequest {
  old_token: string
}

export interface RefreshTokenRequest {
  refresh_token: string
}

export interface RefreshTokenResponse {
  token: string
  access_token?: string
  refresh_token?: string
  expires_in?: number
}

export interface MyProfileResponse {
  user_id?: number
  username?: string
  nickname?: string
  email?: string
  avatar?: string
  follower_count?: number
  is_email_verified?: number
  status?: number
}

export interface UpdateProfileRequest {
  avatar?: string
  nickname?: string
}

export interface UpdatePasswordRequest {
  old_password: string
  new_password: string
  new_password_confirmation: string
}

export interface FollowUserRequest {
  followee_id: number
}

export interface FollowUserResponse {
  count?: number
}

export interface UnfollowUserRequest {
  followee_id: number
}

export interface UnfollowUserResponse {
  unfollow_user_id?: number
}

export interface FollowListItem {
  user_id?: number
  nickname?: string
  avatar?: string
  follower_count?: number
  followed_at?: string
}

export interface FollowMeResponse {
  total?: number
  pageno?: number
  count?: number
  list?: FollowListItem[]
  has_more?: boolean
}

export interface OthersProfileResponse {
  target_user_id?: number
  nickname?: string
  avatar?: string
  follower_count?: number
  follow_status?: number
}

export interface DiscoverItem {
  user_id?: number
  nickname?: string
  avatar?: string
  follower_count?: number
}

export interface DiscoverResponse {
  next_cursor?: number
  has_more?: boolean
  count?: number
  list?: DiscoverItem[]
}

export interface OthersFollowingResponse {
  total?: number
  pageno?: number
  count?: number
  list?: FollowListItem[]
  has_more?: boolean
}

export interface ExampleUser {
  id: number
  username: string
}

export interface ExampleListResponse {
  list: ExampleUser[]
  total: number
  count: number
  pageno: number
}

export const socialApi = {
  login: (payload: LoginRequest) =>
    requestJson<LoginResponse>(
      '/v2/social/auth/login',
      { method: 'POST', body: JSON.stringify(payload) },
      { auth: false },
    ),
  register: (payload: RegisterRequest) =>
    requestJson<RegisterResponse>(
      '/v2/social/auth/register',
      { method: 'POST', body: JSON.stringify(payload) },
      { auth: false },
    ),
  verifyEmail: (payload: VerifyEmailRequest) =>
    requestJson<void>(
      `/v2/social/auth/verify_email?token=${encodeURIComponent(payload.token)}`,
      { method: 'GET' },
      { auth: false },
    ),
  resendEmail: (payload: ResendEmailRequest) =>
    requestJson<void>(
      '/v2/social/auth/resend_verification',
      { method: 'POST', body: JSON.stringify(payload) },
      { auth: false },
    ),
  refreshToken: (payload: RefreshTokenRequest) =>
    requestJson<RefreshTokenResponse>(
      '/v2/social/auth/refresh_token',
      { method: 'POST', body: JSON.stringify(payload) },
      { auth: false },
    ),
  getMeProfile: () => requestJson<MyProfileResponse>('/v2/social/users/me/get_profile'),
  updateMeProfile: (payload: UpdateProfileRequest) =>
    requestJson<{ userID?: number }>(
      '/v2/social/users/me/update_profile',
      { method: 'POST', body: JSON.stringify(payload) },
    ),
  updatePassword: (payload: UpdatePasswordRequest) =>
    requestJson<{ userID?: number }>(
      '/v2/social/users/me/update_password',
      { method: 'POST', body: JSON.stringify(payload) },
    ),
  followUser: (payload: FollowUserRequest) =>
    requestJson<FollowUserResponse>(
      '/v2/social/users/follow',
      { method: 'POST', body: JSON.stringify(payload) },
    ),
  unfollowUser: (payload: UnfollowUserRequest) =>
    requestJson<UnfollowUserResponse>(
      '/v2/social/users/unfollow',
      { method: 'POST', body: JSON.stringify(payload) },
    ),
  getFollowers: (pageno: number, count: number) =>
    requestJson<FollowMeResponse>(
      `/v2/social/users/me/follow_me?pageno=${pageno}&count=${count}`,
      { method: 'GET' },
    ),
  getOthersProfile: (targetUserId: number) =>
    requestJson<OthersProfileResponse>(
      `/v2/social/users/get_others_profile?target_user_id=${targetUserId}`,
      { method: 'GET' },
    ),
  getOthersFollowing: (userId: number, pageno: number, count: number) =>
    requestJson<OthersFollowingResponse>(
      `/v2/social/users/get_others_follow_list?user_id=${userId}&pageno=${pageno}&count=${count}`,
      { method: 'GET' },
    ),
  discoverUsers: (cursor: number, pageSize: number) =>
    requestJson<DiscoverResponse>(
      `/v2/social/users/discover_user?cursor=${cursor}&page_size=${pageSize}`,
      { method: 'GET' },
    ),
  exampleList: (username?: string, count = 10, pageno = 1) => {
    const search = new URLSearchParams()
    if (username) search.set('username', username)
    search.set('count', String(count))
    search.set('pageno', String(pageno))
    return requestJson<ExampleListResponse>(`/v2/get_example_list?${search.toString()}`)
  },
}

