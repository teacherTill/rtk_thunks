import { createSlice } from '@reduxjs/toolkit'
import { getPosts } from './thunks'
const initialState = {
  posts: [],
  status: 'idle', // idle, loading, success, error
  error: null,
}

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.posts.push(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPosts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.status = 'success'
        state.posts = action.payload
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message
      })
  },
})

export default postsSlice.reducer
