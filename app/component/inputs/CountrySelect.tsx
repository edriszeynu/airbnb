"use client"

import useCountries from "@/app/hooks/useCountries"
import Select from "react-select"

export type CountrySelectValue = {
  flag: string
  label: string
  value: string
  latlng: [number, number]
  region: string
}

interface CountrySelectProps {
  value?: CountrySelectValue
  onChange: (value: CountrySelectValue) => void
}

const CountrySelect = ({ value, onChange }: CountrySelectProps) => {
  const { getAll } = useCountries()

  const options = getAll().map((item) => ({
    value: item.value,
    label: item.label,
    flag: item.flag,
    latlng: item.latlng,
    region: item.region,
  }))

  return (
    <Select
      placeholder="Select a country"
      options={options}
      value={value}
      onChange={(value) => onChange(value as CountrySelectValue)}
        formatOptionLabel={(option: any) => (   
          <div className="flex items-center gap-2">
            <span >{option.flag}</span>
            <span className="text-neutral-500 ml-1">{option.label}</span>
          </div>
        )}
        classNames={{
          control: (state) => "p-2 border-2 border-gray-300 rounded-lg",
          input: (state) => "text-sm",
          option: (state) =>
            `text-sm cursor-pointer ${
              state.isFocused ? "bg-gray-100" : ""
            }`,
        }}
        theme={(theme)=>({
            ...theme,
            borderRadius:6,
            colors:{
                ...theme.colors,
                primary:'black',
                primary25:"#ffe4e6"
            }
        })}
    />
  )
}

export default CountrySelect