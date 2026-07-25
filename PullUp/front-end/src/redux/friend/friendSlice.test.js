import { describe, it, expect } from 'vitest'
import friendReducer, {
  sendFriendRequestThunk,
  getFriendRequestsThunk,
  handleFriendRequestThunk,
} from './friendSlice'

const initialState = {
  incomingRequests: [],
  outgoingRequests: [],
  loading: false,
  error: null,
}

describe('friendSlice', () => {
  it('adds outgoing request on sendFriendRequest fulfilled', () => {
    const request = { _id: 'r1', requesterId: 'a', requesteeId: 'b' }
    const state = friendReducer(
      initialState,
      sendFriendRequestThunk.fulfilled(request, 'req', {
        userId: 'a',
        friendUsername: 'PainterBob',
      }),
    )

    expect(state.outgoingRequests).toEqual([request])
    expect(state.loading).toBe(false)
  })

  it('stores incoming and outgoing lists from getFriendRequests', () => {
    const incoming = [{ _id: 'in1' }]
    const withIncoming = friendReducer(
      initialState,
      getFriendRequestsThunk.fulfilled(incoming, 'req', {
        userId: 'a',
        type: 'incoming',
      }),
    )
    expect(withIncoming.incomingRequests).toEqual(incoming)

    const outgoing = [{ _id: 'out1' }]
    const withOutgoing = friendReducer(
      withIncoming,
      getFriendRequestsThunk.fulfilled(outgoing, 'req2', {
        userId: 'a',
        type: 'outgoing',
      }),
    )
    expect(withOutgoing.outgoingRequests).toEqual(outgoing)
  })

  it('removes handled request from both lists', () => {
    const start = {
      ...initialState,
      incomingRequests: [{ _id: 'req-1' }, { _id: 'req-2' }],
      outgoingRequests: [{ _id: 'req-1' }],
    }

    const state = friendReducer(
      start,
      handleFriendRequestThunk.fulfilled(
        { message: 'ok' },
        'req',
        { userId: 'a', requestId: 'req-1', action: 'accept' },
      ),
    )

    expect(state.incomingRequests.map((r) => r._id)).toEqual(['req-2'])
    expect(state.outgoingRequests).toEqual([])
  })

  it('sets error on rejected friend action', () => {
    const state = friendReducer(
      initialState,
      sendFriendRequestThunk.rejected(
        new Error('fail'),
        'req',
        { userId: 'a', friendUsername: 'x' },
        'Already friends',
      ),
    )

    expect(state.loading).toBe(false)
    expect(state.error).toBe('Already friends')
  })
})
