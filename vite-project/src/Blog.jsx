import { PostList } from './components/PostLists.jsx'
import { CreatePost } from './components/CreatePosts.jsx'


import { useQuery } from '@tanstack/react-query'
import { getPosts } from './api/posts.js'

import{ useState }  from 'react'



export function Blog() {

const [author] = useState('')
const [sortBy] = useState('createdAt') 
const [sortOrder] = useState('descending')

  const postsQuery = useQuery({
    queryKey: ['posts', {author, sortBy, sortOrder}],
    queryFn: () => getPosts({author, sortBy, sortOrder}),
  })
 const posts = postsQuery.data ?? []

  return (
    <div style={{ padding: 8 }}>
      <CreatePost />
      <br />
      <hr />
      
      <hr />
      <PostList posts={posts} />
    </div>
  )
}