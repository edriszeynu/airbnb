import ClientOnly from "@/app/component/ClientOnly";
import getCurrentUser from "@/app/actions/getCurrentUser";
import getFavoriteListing from "@/app/actions/getFavorites"; // ፋይሉ getFavorites.ts መሆኑን አረጋግጥ
import EmptyState from "@/app/component/EmptyState";
import FavoritesClient from "./FavoritesClient";

const FavoritesPage = async () => {
  const listings = await getFavoriteListing();
  const currentUser = await getCurrentUser();

  if (listings.length === 0) {
    return (
      <ClientOnly>
        <EmptyState
          title="No favorites found"
          subtitle="Looks like you haven't favorited any listings."
        />
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <FavoritesClient
        listings={listings}
        currentUser={currentUser}
      />
    </ClientOnly>
  );
};

export default FavoritesPage;