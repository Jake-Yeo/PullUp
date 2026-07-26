import { describe, it, expect } from 'vitest'
import pullupReducer, {
  setPullups,
  createPullupThunk,
  updatePullupThunk,
  deletePullupThunk,
} from './pullupSlice'

const initialState = {
  pullups: [],
  loading: false,
  error: null,
}

describe('pullupSlice', () => {
  it('setPullups replaces list', () => {
    const state = pullupReducer(initialState, setPullups([{ _id: 'p1' }]))
    expect(state.pullups).toEqual([{ _id: 'p1' }])
  })

  it('appends on createPullup fulfilled', () => {
    const pullup = { _id: 'p2', title: 'New' }
    const state = pullupReducer(
      { ...initialState, pullups: [{ _id: 'p1' }] },
      createPullupThunk.fulfilled(pullup, 'req', {}),
    )
    expect(state.pullups).toHaveLength(2)
    expect(state.pullups[1]).toEqual(pullup)
  })

  it('updates existing pullup on update fulfilled', () => {
    const state = pullupReducer(
      { ...initialState, pullups: [{ _id: 'p1', title: 'Old' }] },
      updatePullupThunk.fulfilled({ _id: 'p1', title: 'New' }, 'req', {}),
    )
    expect(state.pullups[0].title).toBe('New')
  })

  it('removes pullup on delete fulfilled', () => {
    const state = pullupReducer(
      { ...initialState, pullups: [{ _id: 'p1' }, { _id: 'p2' }] },
      deletePullupThunk.fulfilled('p1', 'req', 'p1'),
    )
    expect(state.pullups.map((p) => p._id)).toEqual(['p2'])
  })
})
