import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Child from './components/Child'
import Navbar from './components/Navbar'
import About from './components/About'
import Service from './components/Service'
import Contactus from './components/Contactus'
import Home from './components/Home'

import ProductDetails from './pages/ProductDetails'

import DemoContact from './components/DemoContact'


const App = () => {
  return <>
  <BrowserRouter>
<Navbar/>

  <Routes>
    <Route path='/Child' element={<Child/>}/>
    <Route path='/' element={<Home/>}/>
   {/* /product/:id
   product/1 */}
    <Route path='/product/:id' element={<ProductDetails/>}/>
    <Route path='/About' element={<About/>}/>
  
    <Route path='/Service' element={<Service/>}/>
    <Route path='/Contactus' element={<Contactus/>}/>
    <Route path='/DemoContact' element={<DemoContact/>}/>
    <Route path='*' element={<h1>Page not found</h1>}/>
  </Routes>
  </BrowserRouter>
  </>
}

export default App