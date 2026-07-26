import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('./secureFetch', () => ({
  secureFetch: vi.fn(),
}))

import { secureFetch } from './secureFetch'
import {
  getFriends,
  sendFriendRequest,
  getFriendRequests,
  handleFriendRequest,
} from './friends'

describe('friends API client', () => {
  beforeEach(() => {
    secureFetch.mockReset()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('getFriends calls users friends endpoint', async () => {
    secureFetch.mockResolvedValue({
      ok: true,
      json: async () => [{ _id: 'f1', name: 'Charlie' }],
    })

    const result = await getFriends('user-1')

    expect(secureFetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/users\/user-1\/friends$/),
      expect.objectContaining({ method: 'GET' }),
    )
    expect(result).toEqual([{ _id: 'f1', name: 'Charlie' }])
  })

  it('sendFriendRequest posts to username path', async () => {
    secureFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ _id: 'req1' }),
    })

    await sendFriendRequest('user-1', 'PainterBob')

    expect(secureFetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/users\/user-1\/friends\/PainterBob$/),
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('getFriendRequests includes type query', async () => {
    secureFetch.mockResolvedValue({
      ok: true,
      json: async () => [],
    })

    await getFriendRequests('user-1', 'incoming')

    expect(secureFetch).toHaveBeenCalledWith(
      expect.stringContaining('/friend_requests?type=incoming'),
      expect.objectContaining({ method: 'GET' }),
    )
  })

  it('handleFriendRequest deletes with action query', async () => {
    secureFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ message: 'ok' }),
    })

    await handleFriendRequest('user-1', 'req-9', 'accept')

    expect(secureFetch).toHaveBeenCalledWith(
      expect.stringContaining('/friend_requests/req-9?action=accept'),
      expect.objectContaining({ method: 'DELETE' }),
    )
  })

  it('throws API error message when response not ok', async () => {
    secureFetch.mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Friend does not exist' }),
    })

    await expect(getFriends('user-1')).rejects.toThrow('Friend does not exist')
  })
})
