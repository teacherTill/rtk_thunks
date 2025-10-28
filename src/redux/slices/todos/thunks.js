import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

//Получение списка задач
export const getPosts = createAsyncThunk('todos/getPosts', async () => {
  const todos = await axios.get('https://jsonplaceholder.typicode.com/todos')
  return todos.data
})
