import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import prisma from "@/app/lib/prismadb";

interface IParams {
  listingId: string;
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ listingId: string }> }
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { listingId } = await context.params;

    if (!listingId || typeof listingId !== "string") {
      return NextResponse.json(
        { error: "Invalid ID" },
        { status: 400 }
      );
    }

    const listing = await prisma.listing.deleteMany({
      where: {
        id: listingId,
        userId: currentUser.id, // ensures owner can delete only their own listing
      },
    });

    return NextResponse.json(listing);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}