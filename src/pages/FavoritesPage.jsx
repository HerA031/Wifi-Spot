import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'
const FavoritesPage = () => {

  const { favorites, remove } = useFavoritesContext()
  return (
    <div className='mx-auto max-w-3xl'>
      <h1 className="text-xl font-bold">Favorites</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">총 {favorites.length}개의 즐겨찾기</p>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
        {favorites.map((f, i) => (
          <li key={i} className='relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'>
            <div className='pr-8 font-bold'>
              {f.name}
            </div>
            <p className='mt-1 text-xs text-slate-600'>
              {f.detail}
            </p>
            <p className='mt-1 text-xs text-slate-600'>
              {f.phone}
            </p>
            <Link 
            to="/map" 
            state={{ selectedSpot: f }} 
            className='mt-3 block rounded-xl bg-slate-50 py-2 text-center text-xs font-medium hover:bg-slate-100'>지도에서 보기</Link>
            <button onClick={() => remove(f) } 
            className='absolute right-4 top-4 cursor-pointer text-lg'>❤️</button>

          </li>
        ))}
      </ul>
    </div>
  )
}

export default FavoritesPage