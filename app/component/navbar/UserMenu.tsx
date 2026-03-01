"use client"

import { AiOutlineMenu } from "react-icons/ai"
import { useCallback, useState, useEffect, useRef } from "react"
import { signOut } from "next-auth/react"
import { useRouter } from "next/navigation"

import Avatar from "./Avatar"
import MenuItem from "./MenuItem"
import useRegisterModal from "@/app/hooks/useRegisterModal"
import useLoginModal from "@/app/hooks/useLoginModal"
import useRentModal from "@/app/hooks/useRentModal"
import { SafeUser } from "@/app/types"
// getCurrentUser import መደረግ የለበትም (client component ውስጥ ስለማይሰራ)

interface UserMenuProps {
  currentUser?: SafeUser | null
}

const UserMenu: React.FC<UserMenuProps> = ({ currentUser }) => {
  const router = useRouter()
  const menuRef = useRef<HTMLDivElement>(null)
  
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const registerModal = useRegisterModal()
  const loginModal = useLoginModal()
  const rentModal = useRentModal()

  // እዚህ ጋር የነበረው const currentUser = getCurrentUser() የሚለው ስህተት ተወግዷል

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleOpen = useCallback(() => {
    setIsOpen((value) => !value)
  }, [])

  const handleAction = useCallback((action: () => void) => {
    setIsOpen(false);
    action();
  }, []);

  const onRent = useCallback(() => {
    if (!currentUser) {
      return loginModal.onOpen()
    }
    rentModal.onOpen()
  }, [currentUser, loginModal, rentModal])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  if (!mounted) return null

  return (
    <div className="relative" ref={menuRef}>
      <div className="flex flex-row items-center gap-3">
        <div
          onClick={onRent}
          className="hidden md:block text-sm font-semibold py-3 px-4 rounded-full hover:bg-neutral-100 transition cursor-pointer"
        >
          Airbnb your home
        </div>
        <div
          onClick={toggleOpen}
          className="p-4 md:py-1 md:px-2 border border-neutral-200 flex flex-row items-center gap-3 rounded-full cursor-pointer hover:shadow-md transition"
        >
          <AiOutlineMenu />
          <div className="hidden md:block">
            <Avatar src={currentUser?.image || undefined} />
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="absolute right-0 top-12 rounded-xl shadow-md w-[40vw] md:w-3/4 bg-white overflow-hidden text-sm z-50 border-[1px] border-neutral-100">
          <div className="flex flex-col cursor-pointer">
            {currentUser ? (
              <>
                <MenuItem onClick={() => handleAction(() => router.push("/trips"))} label="My trips" />
                <MenuItem onClick={() => handleAction(() => router.push("/favorites"))} label="My favorites" />
                <MenuItem onClick={() => handleAction(() => router.push("/reservations"))} label="My reservations" />
                <MenuItem onClick={() => handleAction(() => router.push("/properties"))} label="My listings" />
                <MenuItem onClick={() => handleAction(rentModal.onOpen)} label="Airbnb my home" />
                <hr className="my-2" />
                <MenuItem onClick={() => handleAction(() => signOut())} label="Logout" />
              </>
            ) : (
              <>
                <MenuItem onClick={() => handleAction(loginModal.onOpen)} label="Login" />
                <MenuItem onClick={() => handleAction(registerModal.onOpen)} label="Sign up" />
                <MenuItem onClick={() => handleAction(onRent)} label="Airbnb my home" />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default UserMenu