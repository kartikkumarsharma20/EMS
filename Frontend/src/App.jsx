import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Nav from './component/Nav'
import Home from './component/Home'
import CreateBook from './component/CreateBook'
import AllBook from './component/Allbook'
import Login from './component/Login'
import Signup from './component/Signup'
import Footer from './component/Footer'
import EditBook from './component/EditBook'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav></Nav>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/add-book" element={<CreateBook />} />
  <Route path="/books" element={<AllBook />} />
  <Route path="/edit-book/:id" element={<EditBook />} />
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
      </Routes>
      <Footer></Footer>
      </BrowserRouter>
    </div>
  )
}

export default App