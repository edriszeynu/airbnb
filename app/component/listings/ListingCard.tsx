'use client'

import useCountries from '@/app/hooks/useCountries'
import { SafeListing, SafeUser } from '@/app/types'
import { Listing, Reservation } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { format } from 'date-fns'
import Button from '../navbar/Button'
import HeartButton from "@/app/component/HeartButton"

interface ListingCardProps {
  data: SafeListing
  reservation?: Reservation
  onAction?: (id: string) => void
  disabled?: boolean
  actionLabel?: string
  actionId?: string
  currentUser?: SafeUser | null
}

const ListingCard = ({
  data,
  reservation,
  onAction,
  disabled,
  actionLabel,
  actionId,
  currentUser,
}: ListingCardProps) => {
  const router = useRouter()
  const { getByValue } = useCountries()

  const location = getByValue(data.locationValue)

  const handleCancel = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()

      if (disabled) return

      onAction?.(actionId || '')
    },
    [onAction, actionId, disabled]
  )

  const price = useMemo(() => {
    return reservation ? reservation.totalPrice : data.price
  }, [reservation, data.price])

  const reservationDate = useMemo(() => {
    if (!reservation) return null

    return `${format(
      new Date(reservation.startDate),
      'dd/MM/yyyy'
    )} - ${format(new Date(reservation.endDate), 'dd/MM/yyyy')}`
  }, [reservation])

  return (
    <div
      onClick={() => router.push(`/listings/${data.id}`)}
      className="col-span-1 cursor-pointer group"
    >
      <div className="aspect-square w-full relative overflow-hidden rounded-xl">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition"
          src={data.imageSrc}
          alt="Listing Image"
        />

        {/* ❤️ Heart Button */}
        <div className="absolute top-3 right-3">
          <HeartButton
            listingId={data.id}
            currentUser={currentUser}
          />
        </div>
      </div>

      <div className="mt-2">
        <p className="font-semibold text-lg truncate">
          {location?.region}, {location?.label}
        </p>

        <p className="text-gray-500 text-sm truncate">
          {reservationDate}
        </p>

        <div className="flex items-center mt-1 gap-1">
          <p className="font-semibold text-lg">${price}</p>
          {reservation && (
            <p className="text-gray-500 text-sm">/night</p>
          )}
        </div>

        {onAction && actionLabel && (
          <div className="mt-3">
            <Button
              onClick={handleCancel}
              label={actionLabel}
              disabled={disabled}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default ListingCard