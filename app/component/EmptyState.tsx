"use client"
import { useRouter } from "next/navigation"
import Heading from "./Heading"
import Button from "./navbar/Button"

interface EmptyStateProps {
  title?: string
  subtitle?: string
  showReset?: boolean
}

const EmptyState: React.FC<EmptyStateProps> = ({ title="No listings found", subtitle="Please try another search.", showReset=false }) => {
    const router = useRouter()
  return (
     <div className="flex flex-col items-center justify-center h-full">
        <Heading center title={title} subtitle={subtitle} />
        <div className="w-48 mt-4">
            {showReset && (
                <Button label="Reset filters" onClick={() => router.push("/")} />
            )}</div>
        </div>
  )
}

export default EmptyState