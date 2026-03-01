'use client'

import useSearchModal from '@/app/hooks/useSearchModal'
import React, { useState, useCallback, useMemo } from 'react'
import Modal from './Modal'
import { useRouter } from 'next/navigation'
import { Range } from 'react-date-range'
import dynamic from 'next/dynamic'
import CountrySelect, { CountrySelectValue } from '../inputs/CountrySelect'
import { formatISO } from 'date-fns'
import queryString from 'query-string'
import Heading from '../Heading'
import Calandar from '../listings/Calandar'
import Counter from '../inputs/Counter'
import { DateRange } from 'react-day-picker'

enum STEPS {
  LOCATION = 0,
  DATE = 1,
  INFO = 2,
}

const SearchModal = () => {
  const router = useRouter()
  const searchModal = useSearchModal()

  const [step, setStep] = useState(STEPS.LOCATION)
  const [guestCount, setGuestCount] = useState(1)
  const [roomCount, setRoomCount] = useState(1)
  const [bathroomCount, setBathroomCount] = useState(1)
  const [location, setLocation] = useState<CountrySelectValue | undefined>()

  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  const Map = useMemo(
    () =>
      dynamic(() => import('../Map'), {
        ssr: false,
      }),
    []
  )

  const onBack = useCallback(() => {
    setStep((value) => value - 1)
  }, [])

  const onNext = useCallback(() => {
    setStep((value) => value + 1)
  }, [])

  const onSubmit = useCallback(() => {
    if (step !== STEPS.INFO) {
      return onNext()
    }

    const updatedQuery: any = {
      locationValue: location?.value,
      guestCount,
      roomCount,
      bathroomCount,
    }

    if (dateRange?.from) {
      updatedQuery.startDate = formatISO(dateRange.from)
    }

    if (dateRange?.to) {
      updatedQuery.endDate = formatISO(dateRange.to)
    }

    const url = queryString.stringifyUrl(
      {
        url: '/',
        query: updatedQuery,
      },
      { skipNull: true }
    )

    searchModal.onClose()
    router.push(url)
  }, [
    step,
    location,
    guestCount,
    roomCount,
    bathroomCount,
    dateRange,
    router,
    onNext,
    searchModal,
  ])

  const actionLabel = useMemo(() => {
    return step === STEPS.INFO ? 'Search' : 'Next'
  }, [step])

  const secondaryActionLabel = useMemo(() => {
    return step === STEPS.LOCATION ? undefined : 'Back'
  }, [step])

  // ------------------ BODY CONTENT ------------------

  let bodyContent = (
    <div>
      <Heading
        title="Where do you wanna go?"
        subtitle="Find the perfect location"
      />
      <CountrySelect
        value={location}
        onChange={(value) =>
          setLocation(value as CountrySelectValue)
        }
      />
      <hr />
      <Map center={location?.latlng} />
    </div>
  )

  if (step === STEPS.DATE) {
    bodyContent = (
      <div>
        <Heading title="Select dates" subtitle="Choose your trip dates" />
        <Calandar
          value={dateRange}
          onChange={(value) => setDateRange(value)}
          disabledDates={[]}
        />
      </div>
    )
  }

  if (step === STEPS.INFO) {
    bodyContent = (
      <div>
        <Heading
          title="More information"
          subtitle="Find your perfect place"
        />

        <Counter
          title="Guests"
          subtitle="How many guests are coming?"
          value={guestCount}
          onChange={(value) => setGuestCount(value)}
        />

        <Counter
          title="Rooms"
          subtitle="How many rooms do you need?"
          value={roomCount}
          onChange={(value) => setRoomCount(value)}
        />

        <Counter
          title="Bathrooms"
          subtitle="How many bathrooms do you need?"
          value={bathroomCount}
          onChange={(value) => setBathroomCount(value)}
        />
      </div>
    )
  }

  return (
    <Modal
      isOpen={searchModal.isOpen}
      onClose={searchModal.onClose}
      onSubmit={onSubmit}
      title="Filter"
      actionLabel={actionLabel}
      secondaryAction={step === STEPS.LOCATION ? undefined : onBack}
      secondaryActionLabel={secondaryActionLabel}
      body={bodyContent}
    />
  )
}

export default SearchModal