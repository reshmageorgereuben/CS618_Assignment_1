
import { PostList } from '../components/PostLists.jsx'
import { CreatePost } from '../components/CreatePosts.jsx'
import { Header } from '../components/Header.jsx'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from '../api/posts.js'

import{ useState }  from 'react'



export function Blog() {

const [author, setAuthor] = useState('')
const [sortBy, setSortBy] = useState('createdAt') 
const [sortOrder, setSortOrder] = useState('descending')

  const postsQuery = useQuery({
    queryKey: ['posts', {author, sortBy, sortOrder}],
    queryFn: () => getPosts({author, sortBy, sortOrder}),
  })
  const posts = postsQuery.data ?? []

  return (
    <div style={{ padding: 8 }}>
      <Header />
      <br />
      <hr />
      <br />
      <h1>Welcome to My Blog!</h1>
      <CreatePost />
      <br />
      <hr />
      {/* Filter by:
      <PostFilter field='author' value = { author }  onChange = {(value) => setAuthor(value)} /> */}
      <br />
      {/* <PostSorting fields={['createdAt', 'updatedAt', 'author']}  value = {sortBy} onChange = {(value) => setSortBy(value)}
        orderValue = {sortOrder}
        onOrderChange = { (orderValue) => setSortOrder(orderValue)}
        /> */}
      {/* <hr /> */}
      <PostList posts={posts} />
    </div>
  )
}
