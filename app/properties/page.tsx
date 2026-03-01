import EmptyState from "../component/EmptyState";
import ClientOnly from "../component/ClientOnly";
import getCurrentUser from "../actions/getCurrentUser";
import getListings from "../actions/getListing";
import PropertiesClient from "./PropertiesClient";

const PropertiesPage = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return (
      <ClientOnly>
        <EmptyState title="Unauthorized" subtitle="Please login" />
      </ClientOnly>
    );
  }

  const listings = await getListings({
    userId: currentUser.id,
  }) || []; // ✅ always fallback to empty array

  if (!listings.length) {
    return (
      <ClientOnly>
        <EmptyState
          title="No properties"
          subtitle="Looks like you don't have any properties."
        />
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <PropertiesClient
        listings={listings}
        currentUser={currentUser}
      />
    </ClientOnly>
  );
};

export default PropertiesPage;