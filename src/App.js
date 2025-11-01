import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { POSTS } from './api/POSTS'
import { useState } from 'react'
import PostsList1 from './PostsList1'
import PostsList2 from './PostsList2'

/*  
queryKeys:

            /posts  ->  ['posts']
          /posts/1  ->  ['posts', post.id]
 /posts?authorId=1  ->  ['posts', { authorId: 1 }]
 /posts/2/comments  ->  ['posts', post.id, 'comments']
*/

function App() {
  const [currentPage, setCurrentPage] = useState(<PostsList1 />)

  return (
    <main>
      <button
        onClick={() => {
          setCurrentPage(<PostsList1 />)
        }}
      >
        List 1
      </button>
      <button
        onClick={() => {
          setCurrentPage(<PostsList2 />)
        }}
      >
        List 1
      </button>

      <section>{currentPage}</section>
    </main>
  )
}

export default App
