import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

//Получение списка постов
export const getPosts = createAsyncThunk('posts/getPosts', async () => {
  const posts = await axios.get('https://jsonplaceholder.typicode.com/posts')
  return posts.data
})
