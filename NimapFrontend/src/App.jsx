import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../components/Home'
import Categories from '../components/Categories'
import Products from '../components/Products'

function App() {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<Home/>,
      children:[{
        path:"/",
        element:<Categories/>
      },
      {
        path:"products/:categoryid",
        element:<Products/>
      }
    ]
    }
  ]);
  return (
    <>
      <div className="flex"></div>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
