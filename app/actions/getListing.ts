import prisma from "../lib/prismadb";

export interface IListingParams {
  userId?: string;
  guestCount?: string;
  roomCount?: string;
  bathroomCount?: string;
  startDate?: string;
  endDate?: string;
  locationValue?: string;
  category?: string;
}

export default async function getListings(params: IListingParams) {
  try {
    const {
      userId,
      roomCount,
      bathroomCount,
      guestCount,
      startDate,
      endDate,
      locationValue,
      category,
    } = params;

    let query: any = {};

    // Filter by user
    if (userId) {
      query.userId = userId;
    }

    // Filter by location
    if (locationValue) {
      query.locationValue = locationValue;
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by guest count
    if (guestCount) {
      query.guestCount = {
        gte: +guestCount,
      };
    }

    // Filter by room count
    if (roomCount) {
      query.roomCount = {
        gte: +roomCount,
      };
    }

    // Filter by bathroom count
    if (bathroomCount) {
      query.bathroomCount = {
        gte: +bathroomCount,
      };
    }

    // Filter by date availability
    if (startDate && endDate) {
      query.NOT = {
        reservations: {
          some: {
            OR: [
              {
                endDate: { gte: startDate },
                startDate: { lte: startDate },
              },
              {
                startDate: { lte: endDate },
                endDate: { gte: endDate },
              },
            ],
          },
        },
      };
    }

    const listings = await prisma.listing.findMany({
      where: query,
      orderBy: {
        createdAt: "desc",
      },
    });

    const safeListings = listings.map((listing) => ({
      ...listing,
      createdAt: listing.createdAt.toISOString(),
    }));

    return safeListings;
  } catch (error) {
    throw new Error("Failed to fetch listings");
  }
}