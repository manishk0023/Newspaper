import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import NotFound from './NotFound'
import Navabr from './Component/Navabr'
import Fotter from './Component/Fotter'

export default function App() {
  return (
    <>
      <BrowserRouter>
      <Navabr></Navabr>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='*' element={<NotFound></NotFound>}></Route>    
      </Routes>
      <Fotter></Fotter>
      </BrowserRouter>
    </>
  )
}
