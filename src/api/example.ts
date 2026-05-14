import { requestJson } from './http'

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

export interface ExampleListQuery {
  username?: string
  count?: number
  pageno?: number
}

export function getExampleList(query: ExampleListQuery = {}) {
  const search = new URLSearchParams()

  if (query.username) {
    search.set('username', query.username)
  }
  if (typeof query.count === 'number') {
    search.set('count', String(query.count))
  }
  if (typeof query.pageno === 'number') {
    search.set('pageno', String(query.pageno))
  }

  const suffix = search.toString() ? `?${search.toString()}` : ''
  return requestJson<ExampleListResponse>(`/v2/get_example_list${suffix}`)
}
