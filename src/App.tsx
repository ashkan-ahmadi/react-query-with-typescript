import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { POSTS } from './data/POSTS'

/*  
queryKeys:

            /posts  ->  ['posts']
          /posts/1  ->  ['posts', post.id]
 /posts?authorId=1  ->  ['posts', { authorId: 1 }]
 /posts/2/comments  ->  ['posts', post.id, 'comments']
*/

function App() {
  const postsQuery = useQuery({
    queryKey: ['posts'], // this must be unique
    queryFn: async obj => {
      console.log({ obj })
      await new Promise(r => setTimeout(r, 500))
      return [...POSTS]
    },
  })

  postsQuery.status<<<

  const queryClient = useQueryClient()

  const newPostMutation = useMutation<void, unknown, string>({
    mutationFn: async (title: string) => {
      await new Promise(r => setTimeout(r, 500))
      POSTS.push({ id: Math.random(), title })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] }) // must match queryKey
    },
  })

  if (postsQuery.isLoading) return <h1>Loading...</h1>
  if (postsQuery.isError) return <pre>{JSON.stringify(postsQuery.error, null, 2)}</pre>

  return (
    <>
      <h1>React Query</h1>
      {postsQuery.data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}

      <button
        onClick={() => {
          newPostMutation.mutate('Hello')
        }}
        disabled={newPostMutation.isPending} // no longer has isLoading
      >
        Add Hello
      </button>
    </>
  )
}

export default App
