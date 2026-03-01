import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "./component/navbar/Navbar";
import ClientOnly from "./component/ClientOnly";
import RegisterModal from "./component/modals/RegisterModal";
import ToasterProvider from "./providers/ToasterProvider";
import LoginModal from "./component/modals/LoginModal";
import RentModal from "./component/modals/RentModal";
import SearchModal from "./component/modals/SearchModal";

// 1. getCurrentUserን ሰርቨር ላይ ዳታ ለመውሰድ import አድርግ
import getCurrentUser from "./actions/getCurrentUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Airbnb",
  description: "Airbnb clone",
};

// 2. ፋንክሽኑን async አድርገው
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 3. ዳታውን ከሰርቨር ውሰድ
  const currentUser = await getCurrentUser();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientOnly>
          <ToasterProvider />
          <SearchModal />
          <RentModal />
          <LoginModal />
          <RegisterModal />
          {/* 4. የተወሰደውን currentUser ለ Navbar አስተላልፍ */}
          <Navbar currentUser={currentUser} />
        </ClientOnly>

        <div className="pb-20 pt-28">
          {children}
        </div>
      </body>
    </html>
  );
}