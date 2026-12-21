import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Child from './components/Child'
import Navbar from './components/Navbar'
import About from './components/About'
import Service from './components/Service'
import Contactus from './components/Contactus'


const App = () => {
  return <>
  <BrowserRouter>
<Navbar/>
  <Routes>
    <Route path='/Child' element={<Child/>}/>
    <Route path='/About' element={<About/>}/>
    <Route path='/Service' element={<Service/>}/>
    <Route path='/Contactus' element={<Contactus/>}/>
    <Route path='*' element={<h1>Page not found</h1>}/>
  </Routes>
  </BrowserRouter>
  </>
}

export default App