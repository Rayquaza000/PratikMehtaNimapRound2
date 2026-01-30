import React from 'react'
import Category from './Category'
import { Outlet } from 'react-router-dom'
function Home() {
  return (
    <div className='flex flex-col '>
        <div className='w-full h-fit p-5 bg-purple-800 flex flex-col text-3xl font-bold text-white'>
            <span>Nimap Machine Task Round 2</span>
            <span>Display of Products and Categories</span>
        </div>
        <Outlet/>
    </div>
  )
}

export default Home