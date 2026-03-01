import axios from 'axios'
import { useCallback, useMemo } from 'react'
import { toast } from 'react-hot-toast'
import { SafeUser } from '../types'
import { useRouter } from 'next/navigation'

interface UseFavoriteProps {
  listingId: string
  currentUser?: SafeUser | null
}

const useFavorite = ({ listingId, currentUser }: UseFavoriteProps) => {
  const router = useRouter()
  
  const hasFavorited = useMemo(() => {
    const list = currentUser?.favoriteIds || []
    return list.includes(listingId)
  }, [currentUser, listingId])

  const toggleFavorite = useCallback(async (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    
    try {
      if (hasFavorited) {
        await axios.delete(`/api/favorites/${listingId}`)
        toast.success('Removed from favorites')
      } else {
        await axios.post(`/api/favorites/${listingId}`)
        toast.success('Added to favorites')
      }
      
      router.refresh()
    } catch (error) {
      toast.error('Something went wrong.')
    }
  }, [listingId, hasFavorited, router])

  return {
    hasFavorited,
    toggleFavorite,
  }
}

export default useFavorite