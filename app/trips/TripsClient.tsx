"use client"

import { useRouter } from "next/navigation"
import { SafeReservation, SafeUser } from "../types"
import Heading from "../component/Heading"
import Container from "../component/navbar/Container"
import { useCallback, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import ListingCard from "../component/listings/ListingCard"

interface TripsClientProps {
  reservations: SafeReservation[]   // ✅ MUST be array
  currentUser: SafeUser
}

const TripsClient = ({
  reservations,
  currentUser,
}: TripsClientProps) => {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState("")

  const onCancel = useCallback(
    (id: string) => {
      setDeletingId(id)

      axios
        .delete(`/api/reservations/${id}`) // ✅ fixed URL
        .then(() => {
          toast.success("Reservation canceled")
          router.refresh()
        })
        .catch(() => {
          toast.error("Something went wrong")
        })
        .finally(() => {
          setDeletingId("")
        })
    },
    [router]
  )

  return (
    <Container>
      <Heading
        title="Trips"
        subtitle="Where you have been and where you are going"
      />

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {reservations.map((reservation) => (
          <ListingCard
            key={reservation.id}
            data={reservation.listing}
            actionId={reservation.id}
            onAction={onCancel}
            disabled={deletingId === reservation.id}
            actionLabel="Cancel reservation"
            currentUser={currentUser}
            reservation={reservation}
          />
        ))}
      </div>
    </Container>
  )
}

export default TripsClient