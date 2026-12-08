import React, { useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'

const MapView = () => {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const infoRef = useRef(null)
  const {ready, error}=useKakaoLoader()

  console.log("API 로딩 상태:", ready)
  console.log("API 오류:", error)

  useEffect(()=>{
    if(!ready) return

    if(mapInstanceRef.current) return

    if(!mapRef.current) return

    window.kakao.maps.load(()=>{
      const center =new window.kakao.maps.LatLng(37.5665,126.978)
      const map = new window.kakao.maps.Map(mapRef.current,{
        center,
        level:5
      })
      mapInstanceRef.current=map;
      infoRef.current =new window.kakao.maps.InfoWindow({
        zIndex:10,
        removable:true
      })
    })

  },[ready])

  return (
    <div className='relative h-full w-full'>
      <div ref={mapRef} className='h-full w-full'/>
    </div>
  )
}

export default MapView