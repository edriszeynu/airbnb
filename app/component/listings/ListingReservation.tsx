"use client"

import { useMemo } from "react"
import { differenceInCalendarDays } from "date-fns"
import { DateRange } from "react-day-picker"
import Calandar from "./Calandar"
import Button from "../navbar/Button"

interface ListingReservationProps {
  price: number
  dateRange: DateRange | undefined
  onChange: (value: DateRange | undefined) => void
  disabled?: boolean
  disabledDates: Date[]
  onSubmit: () => void
}

const ListingReservation: React.FC<ListingReservationProps> = ({
  price,
  dateRange,
  onChange,
  disabled,
  disabledDates,
  onSubmit,
}) => {
  const totalDays = useMemo(() => {
    if (dateRange?.from && dateRange?.to) {
      const days = differenceInCalendarDays(
        dateRange.to,
        dateRange.from
      )

      if (days > 0) {
        return days
      }
    }

    return 0
  }, [dateRange])

  const totalPrice = useMemo(() => {
    if (totalDays > 0) {
      return totalDays * price
    }
    return price
  }, [totalDays, price])

  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
      {/* Price */}
      <div className="flex flex-row items-center gap-1 p-4">
        <div className="text-2xl font-semibold">${price}</div>
        <div className="font-light text-neutral-600">night</div>
      </div>

      <hr />

      {/* Calendar */}
      <Calandar
        value={dateRange}
        onChange={onChange}
        disabledDates={disabledDates}
      />

      <hr />

      {/* Button */}
      <div className="p-4">
        <Button
          label="Reserve"
          disabled={disabled}
          onClick={onSubmit}
        />
      </div>

      <hr />

      {/* Total */}
      <div className="p-4 flex flex-row items-center justify-between font-semibold text-lg">
        <div>Total</div>
        <div>${totalPrice}</div>
      </div>
    </div>
  )
}

export default ListingReservation