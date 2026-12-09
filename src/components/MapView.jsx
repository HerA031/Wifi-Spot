import React, { useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'

const MapView = () => {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const infoRef = useRef(null)
  const {ready, error}=useKakaoLoader()

  console.log("API 로딩 상태:", ready)
  console.log("API 오류:", error)

  useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return

    const { kakao } = window

    mapInstanceRef.current = new window.kakao.maps.Map(mapRef.current, {
      center: new kakao.maps.LatLng(37.2636, 127.0286),
      level: 7
    })

    infoRef.current = new window.kakao.maps.InfoWindow({
      zIndex: 10,
      removable: true
    })

}, [ready])

useEffect(()=>{
  if(!ready || !mapRef.current || mapInstanceRef.current) return

  const map = mapInstanceRef.current

  markersRef.current.forEach((m)=>m.setMap(null))
  markersRef.current=[]

  spots.forEach((spot) => {
      if (!spot.lat || !spot.lng) return
      const position = new window.kakao.maps.LatLng(Number(spot.lng), Num(spot.lng))
      const marker = new window.kakao.maps.Marker({ position, map })

    marker.spot = spot
      markersRef.current.push(marker)
      window.kakao.maps.event.addListener(marker, 'click', () => {
        if (infoRef.current) {
          infoRef.current.setContent(
            `
            <div class="p-2 min-w-[160px]">
                          <div class="font-semibold text-sm">${spot.name}</div>
                          <div class="text-xs text-slate-500 mt-1">${spot.detail || '-'}</div>
                          <div class="text-xs text-slate-500">${spot.phone || '-'}</div>
              </div>
            `
          )
          infoRef.current.open(map, marker)
        }
      })
    })
  }, [ready,spots])

    useEffect(() => {

    if (!ready || !selectedSpot || !window.kakao?.maps || !mapInstanceRef.current) return

    const map = mapInstanceRef.current
    const { lat, lng } = selectedSpot

    if (!lat || !lng) return

    const position = new window.kakao.maps.LatLng(Number(lat), Number(lng))
    map.setCenter(position)
    map.setLevel(3)

    const marker = markersRef.current.find(
      (m) => m.spot?.name == selectedSpot.name
    )

    if (marker && infoRef.current) {
      infoRef.current.setContent(
        `
        <div class="p-2 min-w-[160px]">
                    <div class="font-semibold text-sm">${selectedSpot.name}</div>
                    <div class="text-xs text-slate-500 mt-1">${selectedSpot.detail || '-'}</div>
                    <div class="text-xs text-slate-500">${selectedSpot.phone || '-'}</div>
                </div>
        `
      )
      infoRef.current.open(map, marker)
    }

  }, [ready, selectedSpot])
  
  return (
    <div className='relative h-full w-full'>
      <div ref={mapRef} className='h-full w-full'/>
    </div>
  )
}

export default MapView