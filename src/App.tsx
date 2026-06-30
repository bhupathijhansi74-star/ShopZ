import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Cart from './Pages/Cart'
import Payment from './Pages/Payment'
import AddressDetails from './Pages/AddressDetails'
import Login from './Pages/Login'
import Registration from './Pages/Registration'

function App() {


  return (
    <>
      {/* <Login/> */}
      <BrowserRouter>
        <Header>
          <Routes>
            <Route path='/' element={<Registration />} />
            <Route path='/login' element={<Login />} />
            <Route path="/Home" element={<Home />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/addressDetails' element={<AddressDetails />} />
            <Route path='/payment' element={<Payment />}></Route>
          </Routes>
        </Header>
      </BrowserRouter>
    </>
  )
}

export default App
