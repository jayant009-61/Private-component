import React from 'react'
import Nav from './Component/Nav'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Signup from './Signup'
import Privatecom from './Component/Privatecom'


const App = () => {
  return (
    <div>

      <BrowserRouter>
        <Nav />
        <Routes>
         
<Route element={Privatecom}>
          <Route path='/' element={<h1>thisi si home</h1>} />
          <Route path='/about' element={<h1>thisi si about</h1>} />

        
   
</Route>

          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<h1>thisi si signin</h1>} />


        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App