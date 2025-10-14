import { useState } from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'

function App() {
 

  return (
    <>
    {/* <Login/> */}
   
      <BrowserRouter>
         <Header />   
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
