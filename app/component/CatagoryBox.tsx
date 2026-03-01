"use client"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { IconType } from "react-icons"
import qs from "query-string"

interface CatagoryBoxProps {
  icon: IconType
  label: string
  description: string
  selected?: boolean
}

const CatagoryBox: React.FC<CatagoryBoxProps> = ({
  icon: Icon,
  label,
  description,
  selected,
}) => {
  const router = useRouter()
  const params = useSearchParams()

  const handleClick = useCallback(() => {
    let currentQuery: any = {}

    if (params) {
      currentQuery = qs.parse(params.toString())
    }

    const updatedQuery: any = {
      ...currentQuery,
      catagory: label,
    }

    if (params?.get("catagory") === label) {
      delete updatedQuery.catagory
    }

    const url = qs.stringifyUrl(
      {
        url: "/",
        query: updatedQuery,
      },
      { skipNull: true }
    )

    router.push(url)
  }, [label, params, router])

  return (
    <div
      onClick={handleClick}
      className={`flex flex-col items-center justify-center p-4 hover:opacity-80 cursor-pointer ${
        selected ? "opacity-100" : "opacity-50"
      }`}
    >
      <Icon size={24} className="mb-2" />
      <div className="font-medium">{label}</div>
      {/* <div className="text-gray-500 text-sm">{description}</div> */}
    </div>
  )
}

export default CatagoryBox