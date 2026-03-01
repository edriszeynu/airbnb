import bcrypt from 'bcrypt';
import prisma from '@/app/lib/prismadb';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    // ዳታው በትክክል መላኩን ማረጋገጥ
    if (!email || !name || !password) {
      return new NextResponse('Missing fields', { status: 400 });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashPassword, // ማሳሰቢያ፡ በ schema.prisma ላይ ያለው ስም hashPassword ከሆነ እሱን ይጠቀሙ
      }
    });

    return NextResponse.json(user);
  } catch (error: any) {
    console.error("REGISTRATION_ERROR:", error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}