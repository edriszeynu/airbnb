import { NextResponse } from "next/server";
import prisma from "@/app/lib/prismadb";
import getCurrentUser from "@/app/actions/getCurrentUser";

export async function POST(
  request: Request
) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { 
    listingId,
    startDate,
    endDate,
    totalPrice
   } = body;

   if (!listingId || !startDate || !endDate || !totalPrice) {
     return NextResponse.json({ error: "Missing fields" }, { status: 400 });
   }

   // Check for date conflicts with existing reservations
   const conflictingReservations = await prisma.reservation.findMany({
     where: {
       listingId,
       OR: [
         {
           AND: [
             { startDate: { lte: new Date(startDate) } },
             { endDate: { gt: new Date(startDate) } }
           ]
         },
         {
           AND: [
             { startDate: { lt: new Date(endDate) } },
             { endDate: { gte: new Date(endDate) } }
           ]
         },
         {
           AND: [
             { startDate: { gte: new Date(startDate) } },
             { endDate: { lte: new Date(endDate) } }
           ]
         }
       ]
     }
   });

   if (conflictingReservations.length > 0) {
     return NextResponse.json(
       { error: "These dates are already booked" }, 
       { status: 409 }
     );
   }

   // Create the reservation
   const listingAndReservation = await prisma.listing.update({
     where: {
       id: listingId
     },
     data: {
       reservations: {
         create: {
           userId: currentUser.id,
           startDate,
           endDate,
           totalPrice,
         }
       }
     }
   });

   return NextResponse.json(listingAndReservation);
}