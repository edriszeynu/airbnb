"use client"

import { IconType } from "react-icons"

interface CatagoryInputProps {
  label: string
  icon: IconType
  selected: boolean
  onClick?: (value: string) => void
}

const CatagoryInput: React.FC<CatagoryInputProps> = ({ label, icon: Icon, selected, onClick }) => {
  return (
    <div
      className={`flex flex-col items-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition ${
        selected ? "border-black" : "border-neutral-200 hover:border-black"
      }`}
      onClick={() => onClick && onClick(label)}
    >
      <Icon size={40} /> {/* ✅ render as a React component */}
      <div className="font-semibold">{label}</div>
    </div>
  )
}

export default CatagoryInput