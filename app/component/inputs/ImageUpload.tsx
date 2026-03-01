"use client"

import { CldUploadWidget } from "next-cloudinary" 
import Image from "next/image"
import { useCallback } from "react"
import { TbPhotoPlus } from "react-icons/tb"

declare global {
  var cloudinary: any
}

interface ImageUploadProps {
  onChange: (value: string) => void
  value: string
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onChange, value }) => {
  const handleUpload = useCallback((result: any) => {
    // ስህተት 1: 'onchange' ወደ 'onChange' ተስተካክሏል
    onChange(result.info.secure_url)
  }, [onChange])

  return (
    <CldUploadWidget
      onSuccess={handleUpload} // ስህተት 2: በአዲሱ version onUpload በ onSuccess ተተክቷል
      uploadPreset="b6nezg8s" // ማሳሰቢያ: የራሶን preset ስም እዚህ ያስገቡ
      options={{
        maxFiles: 1,
      }}
    >
      {({ open }) => {
        return (
          <div 
            onClick={() => open?.()} 
            className="
              relative 
              cursor-pointer 
              hover:opacity-80 
              transition 
              border-dashed 
              border-2 
              p-20 
              border-neutral-300 
              flex 
              flex-col 
              justify-center 
              items-center 
              gap-4 
              text-neutral-600
            "
          >
            <TbPhotoPlus size={50} />
            <div className="font-semibold text-lg">
              Click to upload
            </div>
            {value && (
              <div className="absolute inset-0 w-full h-full">
                <Image 
                  src={value} 
                  alt="Upload" 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
              </div>
            )}
          </div>
        )
      }}
    </CldUploadWidget>
  )
}

export default ImageUpload