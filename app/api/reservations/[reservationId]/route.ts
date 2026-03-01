import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import prisma from "@/app/lib/prismadb";

interface IParams {
  reservationId?: string;
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<IParams> } // 1. params Promise መሆኑን እንገልጻለን
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. params-ን await እናደርጋለን (Next.js 15+ የግድ ያስፈልጋል)
    const { reservationId } = await params;

    if (!reservationId || typeof reservationId !== "string") {
      return NextResponse.json(
        { error: "Invalid ID" },
        { status: 400 }
      );
    }

    // ሪዘርቬሽኑን የያዘው ሰው ወይም የቤቱ ባለቤት ብቻ እንዲሰርዙት ያደርጋል
    const reservation = await prisma.reservation.deleteMany({
      where: {
        id: reservationId,
        OR: [
          { userId: currentUser.id },
          { listing: { userId: currentUser.id } }
        ]
      }
    });

    return NextResponse.json(reservation);
  } catch (error) {
    console.error("DELETE_ERROR", error);
    return NextResponse.json(
      { error: "Internal Error" },
      { status: 500 }
    );
  }
}