import { useState } from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Cart from './Pages/Cart'

function App() {
 

  return (
    <>
    {/* <Login/> */}
   
      <BrowserRouter>
         <Header />   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
