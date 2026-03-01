"use client"

import Container from "./Container"
import CatagoryBox from "../CatagoryBox"

import {
  TbBeach,
  TbMountain,
  TbPool,
} from "react-icons/tb"
import { GiWindmill, GiIsland } from "react-icons/gi"
import { MdOutlineVilla } from "react-icons/md"

import { usePathname, useSearchParams } from "next/navigation"

export const catagories = [
  {
    label: "Beach",
    icon: TbBeach,
    description: "This property is close to the beach!",
  },
  {
    label: "Windmills",
    icon: GiWindmill,
    description: "This property has windmills!",
  },
  {
    label: "Modern",
    icon: MdOutlineVilla,
    description: "This property is modern!",
  },
  {
    label: "Countryside",
    icon: TbMountain,
    description: "This property is in the countryside!",
  },
  {
    label: "Pools",
    icon: TbPool,
    description: "This property has a pool!",
  },
  {
    label: "Islands",
    icon: GiIsland, // ✅ FIX
    description: "This property is on an island!",
  },
  {
    label: "Lake",
    icon: TbPool,
    description: "This property is close to a lake!",
  },
  {
    label: "Skiing",
    icon: TbMountain,
    description: "This property has skiing activities!",
  },
  {
    label: "Camping",
    icon: TbMountain,
    description: "This property has camping activities!",
  },
  {
    label: "Arctic",
    icon: TbPool,
    description: "This property is in arctic environment!",
  },
  {
    label: "Castles",
    icon: MdOutlineVilla,
    description: "This property is an ancient castle!",
  },
  {
    label: "Caves",
    icon: GiWindmill,
    description: "This property is in a cave!",
  },
  {
    label: "Desert",
    icon: TbPool,
    description: "This property is in the desert!",
  },
  {
    label: "Barns",
    icon: MdOutlineVilla,
    description: "This property is in a barn!",
  },
]

const Catagories = () => {
  const params = useSearchParams()
  const catagory = params?.get("catagory")
  const pathname = usePathname()

  if (pathname !== "/") {
    return null
  }

  return (
    <Container>
      <div className="pt-4 flex flex-row items-center justify-between overflow-x-auto">
        {catagories.map((item) => (
          <CatagoryBox
            key={item.label}
            label={item.label}
            icon={item.icon}
            description={item.description}
            selected={item.label === catagory}
          />
        ))}
      </div>
    </Container>
  )
}

export default Catagories