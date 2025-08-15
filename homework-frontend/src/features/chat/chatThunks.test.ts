import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { makeStore } from '../../app/store'
import { fetchChats, sendChat } from './chatThunks'

const chats = [{ id: '1', username: 'alice', body: 'hi', createdAt: '2025-08-10T00:00:00Z' }]

const okJson = (data: any) => ({
  ok: true,
  status: 200,
  json: async () => data,
  text: async () => JSON.stringify(data),
}) as Response

const okEmpty = () => ({
  ok: true,
  status: 204,
  json: async () => ({}),
  text: async () => '',
}) as Response

const fail = (status = 500, body = 'Server error') => ({
  ok: false,
  status,
  json: async () => ({ error: body }),
  text: async () => body,
}) as Response

describe('chat thunks', () => {
  const origFetch = globalThis.fetch
  beforeEach(() => {
    vi.restoreAllMocks()
  })
  afterEach(() => {
    globalThis.fetch = origFetch!
  })

  it('fetchChats success', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce(okJson(chats))
    const store = makeStore({ auth: { token: 't', username: 'bob' } as any })
    const res = await store.dispatch(fetchChats()).unwrap()
    expect(res).toEqual(chats)
  })

  it('sendChat success', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce(okEmpty())
    const store = makeStore({ auth: { token: 't', username: 'bob' } as any })
    await expect(store.dispatch(sendChat({ body: 'hello' })).unwrap()).resolves
  })

  it('fetchChats failure propagates message', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce(fail(401, 'Unauthorized'))
    const store = makeStore({ auth: { token: 'bad', username: 'bob' } as any })
    await expect(store.dispatch(fetchChats()).unwrap()).rejects.toBe('Unauthorized')
  })
})
