import React from "react"
import ClientOnly from "./component/ClientOnly"
import Container from "./component/navbar/Container"
import EmptyState from "./component/EmptyState"
import getListings, { IListingParams } from "./actions/getListing"
import ListingCard from "./component/listings/ListingCard"
import getCurrentUser from "./actions/getCurrentUser"
import { SafeListing } from "./types"

interface HomeProps {
  searchParams: IListingParams | Promise<IListingParams>  // <- handle Promise
}

const Home = async ({ searchParams }: HomeProps) => {
  // ✅ unwrap searchParams if it’s a Promise
  const params: IListingParams =
    typeof searchParams === "object" && "then" in searchParams
      ? await searchParams
      : searchParams

  const listings = await getListings(params)
  const currentUser = await getCurrentUser()

  if (!listings || listings.length === 0) {
    return (
      <ClientOnly>
        <EmptyState
          showReset
          title="No listings found"
          subtitle="Please try another search."
        />
      </ClientOnly>
    )
  }

  return (
    <ClientOnly>
      <Container>
        <div
          className="
            pt-24
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
            2xl:grid-cols-6
            gap-8
          "
        >
          {listings.map((listing: SafeListing) => (
            <ListingCard
              key={listing.id}
              data={listing}
              currentUser={currentUser}
            />
          ))}
        </div>
      </Container>
    </ClientOnly>
  )
}

export default Home