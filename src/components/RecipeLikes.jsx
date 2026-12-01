import PropTypes from 'prop-types'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext.jsx'
import { recipeTrackLike, getTotalLikes, getLikeStatus } from '../api/likes.js'

export function LikeButton({ recipeId }) {
  const [token] = useAuth()
  const [session, setSession] = useState()
  const queryClient = useQueryClient()

  const totalLikes = useQuery({
    queryKey: ['totalLikes', recipeId],
    queryFn: () => getTotalLikes(recipeId),
  })

  const likeStatus = useQuery({
    queryKey: ['likeStatus', recipeId, token],
    queryFn: () => getLikeStatus(token, recipeId),
    enabled: Boolean(token),
  })

  const liked = likeStatus.data?.liked ?? false

  const trackLikeMutation = useMutation({
    mutationFn: (action) =>
      recipeTrackLike(token, { recipeId, action, session }),
    onSuccess: (data) => {
      setSession(data?.session)
      queryClient.invalidateQueries({
        queryKey: ['totalLikes', recipeId],
      })
      queryClient.invalidateQueries({
        queryKey: ['likeStatus', recipeId, token],
      })
    },
  })

  return (
    <div className='flex items-center gap-2'>
      <button
        type='button'
        disabled={
          !token ||
          likeStatus.isLoading ||
          likeStatus.isError ||
          trackLikeMutation.isPending
        }
        aria-label={liked ? 'Unlike recipe' : 'Like recipe'}
        aria-pressed={liked}
        onClick={() => trackLikeMutation.mutate(liked ? 'unlike' : 'like')}
        className='text-2xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
      >
        {liked ? '❤️' : '♡'}
      </button>

      <span className='text-sm font-medium text-[#35483D]'>
        {totalLikes.data?.likes ?? '—'}
      </span>
    </div>
  )
}

LikeButton.propTypes = {
  recipeId: PropTypes.string.isRequired,
}
