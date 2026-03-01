"use client"

import useCountries from '@/app/hooks/useCountries'
import useSearchModal from '@/app/hooks/useSearchModal'
import { useSearchParams } from 'next/navigation'
import React, { useMemo } from 'react'
import { BiSearch } from 'react-icons/bi'
import { differenceInDays, format } from 'date-fns'

const Search = () => {
  const searchModal = useSearchModal()
  const params = useSearchParams()
  const { getByValue } = useCountries()

  const locationValue = params?.get('locationValue')
  const startDate = params?.get('startDate')
  const endDate = params?.get('endDate')
  const guestCount = params?.get('guestCount')

  // 📍 Location Label
  const locationLabel = useMemo(() => {
    if (locationValue) {
      const country = getByValue(locationValue)
      return country?.label || 'Anywhere'
    }
    return 'Anywhere'
  }, [locationValue, getByValue])

  // 📅 Duration Label
  const durationLabel = useMemo(() => {
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)

      const diff = differenceInDays(end, start)

      if (diff < 1) {
        return '1 Day'
      }

      return `${diff} Days`
    }

    return 'Any Week'
  }, [startDate, endDate])

  // 👥 Guest Label
  const guestLabel = useMemo(() => {
    if (guestCount) {
      return `${guestCount} Guest${Number(guestCount) > 1 ? 's' : ''}`
    }
    return 'Add Guests'
  }, [guestCount])

  return (
    <div
      onClick={searchModal.onOpen}
      className="border-[1px] w-full md:w-auto py-2 rounded-full shadow-sm hover:shadow-md transition cursor-pointer"
    >
      <div className="flex flex-row items-center justify-between">
        
        {/* Location */}
        <div className="text-sm font-semibold px-6">
          {locationLabel}
        </div>

        {/* Dates */}
        <div className="hidden sm:block text-sm font-semibold px-6 border-x-[1px] flex-1 text-center">
          {durationLabel}
        </div>

        {/* Guests + Search Icon */}
        <div className="text-sm pl-6 pr-2 text-gray-600 flex flex-row items-center gap-3">
          <div className="hidden sm:block">
            {guestLabel}
          </div>

          <div className="p-2 bg-rose-500 rounded-full text-white">
            <BiSearch size={18} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Search