"use client"

import React, { useMemo, useState } from "react"
import { FieldValues, SubmitHandler, useForm } from "react-hook-form"
import dynamic from "next/dynamic"
import Modal from "./Modal"
import useRentModal from "@/app/hooks/useRentModal"
import Heading from "../Heading"
import { catagories } from "../navbar/Catagories"
import CatagoryInput from "../inputs/CatagoryInput"
import CountrySelect from "../inputs/CountrySelect"
import Counter from "../inputs/Counter"
import ImageUpload from "../inputs/ImageUpload"
import Input from "../inputs/Input"
import axios from "axios"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

const Map = dynamic(() => import("../Map"), { ssr: false })

enum STEPS {
  CATEGORY = 0,
  LOCATION = 1,
  INFO = 2,
  IMAGES = 3,
  DESCRIPTION = 4,
  PRICE = 5,
}

const RentModal = () => {
  const rentModal = useRentModal()
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(STEPS.CATEGORY)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<FieldValues>({
    defaultValues: {
      category: "",
      location: null,
      guestCount: 1,
      roomCount: 1,
      bathroomCount: 1,
      imageSrc: "",
      price: 1,
      title: "",
      description: "",
    },
  })

  const category = watch("category")
  const location = watch("location")
  const guestCount = watch("guestCount")
  const imageSrc = watch("imageSrc")

  const onBack = () => setStep((value) => value - 1)
  const onNext = () => setStep((value) => value + 1)

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    if (step !== STEPS.PRICE) {
      return onNext()
    }

    setLoading(true)

    axios
      .post("/api/listings", data)
      .then((response) => {
        toast.success("Listing created successfully!")
        reset()
        setStep(STEPS.CATEGORY)
        rentModal.onClose()
        // Redirect to the newly created listing page
        router.push(`/listings/${response.data.id}`)
      })
      .catch(() => {
        toast.error("Something went wrong")
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const customValue = (id: string, value: any) => {
    setValue(id, value, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    })
  }

  const actionLabel = useMemo(
    () => (step === STEPS.PRICE ? "Create" : "Next"),
    [step]
  )

  const secondaryActionLabel = useMemo(
    () => (step === STEPS.CATEGORY ? undefined : "Back"),
    [step]
  )

  let bodyContent = (
    <div className="flex flex-col gap-8">
      <Heading
        title="Select a category"
        subtitle="What type of property are you renting?"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto">
        {catagories.map((item) => (
          <CatagoryInput
            key={item.label}
            label={item.label}
            icon={item.icon}
            selected={category === item.label}
            onClick={(catagory) => customValue("category", catagory)}
          />
        ))}
      </div>
    </div>
  )

  if (step === STEPS.LOCATION) {
    bodyContent = (
      <div className="flex flex-col gap-4">
        <Heading
          title="Where is your place located"
          subtitle="Help guests find you!"
        />
        <CountrySelect
          value={location}
          onChange={(value) => customValue("location", value)}
        />
        <Map center={location?.latlng || [51.505, -0.09]} />
      </div>
    )
  }

  if (step === STEPS.INFO) {
    bodyContent = (
      <div className="flex flex-col gap-4">
        <Heading
          title="Share some details about your place"
          subtitle="What amenities do you have?"
        />
        <Counter
          title="Number of guests"
          subtitle="How many guests can stay?"
          value={guestCount}
          onChange={(value) => customValue("guestCount", value)}
        />
        <hr />
        <Counter
          title="Number of rooms"
          subtitle="How many rooms do you have?"
          value={watch("roomCount")}
          onChange={(value) => customValue("roomCount", value)}
        />
        <hr />
        <Counter
          title="Number of bathrooms"
          subtitle="How many bathrooms do you have?"
          value={watch("bathroomCount")}
          onChange={(value) => customValue("bathroomCount", value)}
        />
      </div>
    )
  }

  if (step === STEPS.IMAGES) {
    bodyContent = (
      <div className="flex flex-col gap-4">
        <Heading
          title="Add a photo of your place"
          subtitle="Show guests what your place looks like!"
        />
        <ImageUpload
          value={imageSrc}
          onChange={(value) => customValue("imageSrc", value)}
        />
      </div>
    )
  }

  if (step === STEPS.DESCRIPTION) {
    bodyContent = (
      <div className="flex flex-col gap-4">
        <Heading
          title="How would you describe your place?"
          subtitle="Short and sweet works best!"
        />
        <Input
          id="title"
          disabled={loading}
          label="Title"
          register={register}
          errors={errors}
          required
        />
        <hr />
        <Input
          id="description"
          disabled={loading}
          label="Description"
          register={register}
          errors={errors}
          required
        />
      </div>
    )
  }

  if (step === STEPS.PRICE) {
    bodyContent = (
      <div className="flex flex-col gap-4">
        <Heading
          title="Now, set your price"
          subtitle="How much do you charge per night?"
        />
        <Input
          type="number"
          id="price"
          disabled={loading}
          label="Price"
          register={register}
          errors={errors}
          required
          formatPrice
        />
      </div>
    )
  }

  return (
    <Modal
      body={bodyContent}
      title="Airbnb your home"
      isOpen={rentModal.isOpen}
      onClose={rentModal.onClose}
      onSubmit={handleSubmit(onSubmit)}
      actionLabel={actionLabel}
      secondaryActionLabel={secondaryActionLabel}
      secondaryAction={step === STEPS.CATEGORY ? undefined : onBack}
    />
  )
}

export default RentModal