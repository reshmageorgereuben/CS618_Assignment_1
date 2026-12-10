
import { PostList } from '../components/PostLists.jsx'
import { CreatePost } from '../components/CreatePosts.jsx'
import { Header } from '../components/Header.jsx'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from '../api/posts.js'
//import PropTypes from 'prop-types'
//import{ useState }  from 'react'
import { Helmet } from 'react-helmet-async'


export function Blog() {

// const [author, setAuthor] = useState('')
// const [sortBy, setSortBy] = useState('createdAt') 
// const [sortOrder, setSortOrder] = useState('descending')

  const postsQuery = useQuery({
    queryKey: ['posts', {}],
    queryFn: () => getPosts({}),
  })
  const posts = postsQuery.data ?? []

  return (
    <div style={{ padding: 8 }}>
            <Helmet>
                      <meta
          name='description'
          content='A blog full of articles about full-stack React development.'
        />

        <title>Full-Stack React Blog</title>
      </Helmet>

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
      <hr />
      <PostList posts={posts} />
    </div>
  )
}
// Blog.propTypes = {
//   initialData: PropTypes.shape(PostList.propTypes.posts),
// }
