import { NextResponse } from "next/server"
import prisma from "@/app/lib/prismadb"
import  getCurrentUser  from "@/app/actions/getCurrentUser"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId')
    const category = searchParams.get('category')
    const roomCount = searchParams.get('roomCount')
    const guestCount = searchParams.get('guestCount')
    const bathroomCount = searchParams.get('bathroomCount')
    const locationValue = searchParams.get('locationValue')

    let query: any = {}

    if (userId) {
      query.userId = userId
    }

    if (category) {
      query.category = category
    }

    if (roomCount) {
      query.roomCount = {
        gte: +roomCount
      }
    }

    if (guestCount) {
      query.guestCount = {
        gte: +guestCount
      }
    }

    if (bathroomCount) {
      query.bathroomCount = {
        gte: +bathroomCount
      }
    }

    if (locationValue) {
      query.locationValue = locationValue
    }

    const listings = await prisma.listing.findMany({
      where: query,
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(listings)
  } catch (error) {
    console.error("LISTINGS_GET_ERROR:", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()

    const {
      title,
      description,
      imageSrc,
      price,
      roomCount,
      bathroomCount,
      guestCount,
      location,
      category,
    } = body

    if (
      !title ||
      !description ||
      !imageSrc ||
      !price ||
      !roomCount ||
      !bathroomCount ||
      !guestCount ||
      !location ||
      !category
    ) {
      return new NextResponse("Missing fields", { status: 400 })
    }

    const listing = await prisma.listing.create({
      data: {
        title,
        description,
        imageSrc,
        price: Number(price),
        roomCount: Number(roomCount),
        bathroomCount: Number(bathroomCount),
        guestCount: Number(guestCount),
        locationValue: location.value,
        category,
        userId: currentUser.id,
      },
    })

    return NextResponse.json(listing)
  } catch (error) {
    console.error("LISTINGS_ERROR:", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}