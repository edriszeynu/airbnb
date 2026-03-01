import prisma from "@/app/lib/prismadb";

interface IParams {
  listingId?: string;
}

export async function getListingById(params: IParams) {
  try {
    const { listingId } = params;

    if (!listingId) {
      return null;
    }

    const listing = await prisma.listing.findUnique({
      where: {
        id: listingId,
      },
      include: {
        user: true,
      },
    });

    console.log('listing is found')

    if (!listing) {
      return null;
    }

    // Date objectsን ወደ String በመቀየር Serialization Errorን መከላከል
    return {
      ...listing,
      createdAt: listing.createdAt.toISOString(),
      user: {
        ...listing.user,
        createdAt: listing.user.createdAt.toISOString(),
        updatedAt: listing.user.updatedAt.toISOString(),
        emailVerified: listing.user.emailVerified?.toISOString() || null,
      },
    };
  } catch (error: any) {
    return null;
  }
}