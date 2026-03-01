"use client"

import useCountries from "@/app/hooks/useCountries"
import { SafeUser } from "@/app/types"
import Image from "next/image"
import Map from "../Map"
// አማራጭ፡ አምሳያ (Avatar) ኮምፖነንት ካለህ እሱን መጠቀም ትችላለህ

interface ListingInfoProps {
  user: SafeUser
  category: {
    icon: any // አዶው (Icon) ኮምፖነንት ከሆነ 'any' ወይም 'IconType' መሆን አለበት
    label: string
    description: string
  } | undefined
  description: string
  locationValue: string
  roomCount: number
  bathroomCount: number
  guestCount: number
}

const ListingInfo: React.FC<ListingInfoProps> = ({ 
  user, 
  category, 
  description, 
  roomCount, 
  bathroomCount, 
  guestCount, 
  locationValue 
}) => {
  const { getByValue } = useCountries()
  const coordinates = getByValue(locationValue)?.latlng

  return (
    <div className="col-span-4 flex flex-col gap-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-row items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            {/* 
               ማስተካከያ፦ user.image ባዶ ከሆነ '/images/placeholder.jpg' እንዲጠቀም 
               ወይም Avatar የሚል ኮምፖነንት ካለህ src={user?.image} ብለህ ለሱ መስጠት ትችላለህ
            */}
            <Image 
              src={user?.image || "/placeholder.png"} 
              alt="User Image" 
              width={40} 
              height={40} 
              className="rounded-full object-cover aspect-square"
            />
          </div>
          <div className="flex flex-col">
            <div className="text-xl font-semibold flex flex-row items-center gap-2">
              <div>Hosted by {user?.name}</div>
            </div>
            <div className="flex flex-row items-center gap-4 font-light text-neutral-500">
              <div>{guestCount} guests</div>
              <div>{roomCount} rooms</div>
              <div>{bathroomCount} bathrooms</div>
            </div>
          </div>
        </div>
        <hr />
        {category && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-row items-center gap-4">
               {/* Icon ኮምፖነንት ከሆነ እንዲህ ይጻፋል */}
               <category.icon size={40} className="text-neutral-600" />
               <div className="flex flex-col">
                  <div className="text-lg font-semibold">{category.label}</div>
                  <div className="text-neutral-500 font-light">{category.description}</div>
               </div>
            </div>
          </div>
        )}
        <hr />
        <div className="text-lg font-light text-neutral-500">
          {description}
        </div>
        <hr />
        <Map center={coordinates}/>
      </div>
    </div>      
  )
}

export default ListingInfo