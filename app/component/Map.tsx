"use client"

import L from "leaflet"
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { useEffect } from "react"

// 1. Icon ስህተቱን በቋሚነት ለመፍታት CDN ሊንኮችን መጠቀም የተሻለ ነው
// ይህም በ Turbopack ላይ የሚመጣውን "iconUrl not set" ስህተት ይፈታል
const customIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

interface MapProps {
  center?: [number, number]
}

// ማፑን Re-center ለማድረግ
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center)
  }, [center, map])
  return null
}

const Map = ({ center }: MapProps) => {
  const position: [number, number] = center ?? [51.505, -0.09]

  return (
    <div className="h-[400px] w-full relative z-0 border rounded-md overflow-hidden">
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* እዚህ ጋር icon={customIcon} የግድ ያስፈልጋል */}
        <Marker position={position} icon={customIcon} />
        
        <ChangeView center={position} />
      </MapContainer>
    </div>
  )
}

export default Map