import { createSlice } from '@reduxjs/toolkit'
import { getTodos } from './thunks'
const initialState = {
  todos: [],
  status: 'idle', // idle, loading, success, error
  error: null,
}

export const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.todos.push(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.status = 'success'
        state.todos = action.payload
      })
      .addCase(getTodos.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message
      })
  },
})

export default todosSlice.reducer
