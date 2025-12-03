import React from 'react'
import Layout from './all/layaout'
import Home from './all/home'
import Contact from './all/contact'
import About from './all/about'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Info from './all/info'
import Catalog from './all/catalog'
function App() {
  let router = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          index:true,
          element:<Home/>,
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/catalog",
          element:<Catalog/>
        },
        {
          path:"/info/:id",
          element:<Info/>
        }
      ]
    }
  ])
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
