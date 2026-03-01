import prisma from "../lib/prismadb"

interface IParams {
  listingId?: string
  userId?: string
  authorId?: string
}

export default async function getReservations(params: IParams) {
  const { listingId, userId, authorId } = params

  const query: any = {}

  if (listingId) query.listingId = listingId
  if (userId) query.userId = userId
  if (authorId) query.listing = { userId: authorId }

  try {
    const reservations = await prisma.reservation.findMany({
      where: query,
      include: { 
        listing: true,
        user: true 
      },
      orderBy: { createdAt: "desc" },
    })

    // convert dates to string for SafeReservation type
    const safeReservations = reservations.map((reservation) => ({
      ...reservation,
      createdAt: reservation.createdAt.toISOString(),
      startDate: reservation.startDate.toISOString(),
      endDate: reservation.endDate.toISOString(),
      listing: {
        ...reservation.listing,
        createdAt: reservation.listing.createdAt.toISOString(),
      },
      user: {
        ...reservation.user,
        createdAt: reservation.user.createdAt.toISOString(),
        updatedAt: reservation.user.updatedAt.toISOString(),
        emailVerified: reservation.user.emailVerified?.toISOString() || null,
      },
    }))

    return safeReservations
  } catch (error: any) {
    console.error("getReservations error:", error)
    return []
  }
}