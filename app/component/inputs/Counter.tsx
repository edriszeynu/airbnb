"use client"

import { useCallback } from "react"
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai"

interface CounterProps {
  title: string
  subtitle: string
  value: number
  onChange: (value: number) => void
}
const Counter = ({ title, subtitle, value, onChange }: CounterProps) => {
    const onAdd = useCallback(() => onChange(value + 1), [value, onChange])
    const onReduce = useCallback(() => onChange(value - 1), [value, onChange])    
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-semibold">{title}</div>
          <div className="font-light">{subtitle}</div>
        </div>
        <button
          onClick={onReduce}
          disabled={value <= 1}
          className="border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <AiOutlineMinus/>
        </button>
        <span className="font-semibold">{value}</span>
        <button
          onClick={onAdd}
          className="border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center"
        >
            <AiOutlinePlus className="rotate-90"/>
        </button>
      </div>
    </div>
  )
}

export default Counter