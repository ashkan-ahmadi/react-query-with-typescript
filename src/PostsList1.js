import { useQueryClient, useQuery } from '@tanstack/react-query'
import { getPosts } from './api/POSTS'

export default function PostsList1() {
  const postsQuery = useQuery({
    queryKey: ['posts'], // this must be unique
    queryFn: getPosts,
    staleTime: 5000,

    // refetchInterval: 1000, // this will take precedence over staleTime
    enabled: true, // if this query depends on the existance of another value, set to that. default is true
  })

  const queryClient = useQueryClient()

  if (postsQuery.isLoading) return <h1>Loading...</h1>
  if (postsQuery.isError) return <pre>{JSON.stringify(postsQuery.error, null, 2)}</pre>

  return (
    <>
      <h1>Posts List 1</h1>

      <p>Fetch Status: {postsQuery.fetchStatus}</p>
      <p>Status: {postsQuery.status}</p>
      {postsQuery.data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}

      <button
        onClick={() => {
          queryClient.invalidateQueries({ queryKey: ['posts'] })
        }}
      >
        Invalidate posts
      </button>
    </>
  )
}
