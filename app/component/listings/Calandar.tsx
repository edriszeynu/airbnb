"use client"

import { DayPicker, DateRange } from "react-day-picker"
import "react-day-picker/dist/style.css"

interface CalandarProps {
  value: DateRange | undefined
  onChange: (value: DateRange | undefined) => void
  disabledDates: Date[]
}

const Calandar: React.FC<CalandarProps> = ({
  value,
  onChange,
  disabledDates,
}) => {
  return (
    <div className="p-4">
      <DayPicker
        mode="range"
        selected={value}
        onSelect={onChange}
        disabled={disabledDates}
        fromDate={new Date()}
      />
    </div>
  )
}

export default Calandar