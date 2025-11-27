import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Cart from './Pages/Cart'
import Payment from './Pages/payment'
import AddressDetails from './Pages/AddressDetails'

function App() {


  return (
    <>
      {/* <Login/> */}
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/addressDetails' element={<AddressDetails/>} />
          <Route path='/payment' element={<Payment/>}></Route>
        </Routes> 
      </BrowserRouter>
    </>
  )
}

export default App
