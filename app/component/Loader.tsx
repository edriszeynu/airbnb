"use client"

import { PuffLoader } from "react-spinners"

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <PuffLoader size={100} />
    </div>
  )
}

export default Loader