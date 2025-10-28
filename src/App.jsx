import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getPosts } from './redux/slices/posts/thunks'

function App() {
  const dispatch = useDispatch()

  const { posts, status, error } = useSelector((state) => state.posts)

  useEffect(() => {
    dispatch(getPosts())
  }, [])

  useEffect(() => {
    console.log({
      посты: posts,
      статус: status,
      ошибка: error,
    })
  }, [posts, status, error])
  if (status === 'loading') {
    return <h1>Загрузка...</h1>
  }
  if (status === 'error') {
    return (
      <h1 style={{ color: 'red' }}>
        Упс! произошла ошибка.. <br />
        {error}
      </h1>
    )
  }
  if (posts.length === 0) {
    return <h1>Постов еще нет(</h1>
  }

  return (
    <div>
      {posts.map((post) => (
        <h4 key={post.id}>{post.title}</h4>
      ))}
    </div>
  )
}

export default App
