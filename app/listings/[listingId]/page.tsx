import getCurrentUser from "@/app/actions/getCurrentUser";
import { getListingById } from "@/app/actions/getListingById";
import getReservation from "@/app/actions/getReservations";
import ClientOnly from "@/app/component/ClientOnly";
import EmptyState from "@/app/component/EmptyState";
import ListingClient from "./ListingClient";

interface IParams {
  listingId: string;
}

const ListingPage = async ({ params }: { params: Promise<IParams> }) => {
  const { listingId } = await params;

  if (!listingId) {
    return (
      <ClientOnly>
        <EmptyState 
          title="Listing not found" 
          subtitle="The listing ID is missing." 
        />
      </ClientOnly>
    );
  }

  const listing = await getListingById({ listingId });
  const reservations = await getReservation({ listingId });
  const currentUser = await getCurrentUser();

  if (!listing) {
    return (
      <ClientOnly>
        <EmptyState
          title="Listing not found"
          subtitle="The property you are looking for does not exist."
        />
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <ListingClient
        listing={listing}
        reservations={reservations || []}
        currentUser={currentUser || null}
      />
    </ClientOnly>
  );
};

export default ListingPage;