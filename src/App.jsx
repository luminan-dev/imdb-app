import { useState } from 'react'
import { Route, Routes } from "react-router-dom"
import {Home } from './Pages/Home'
import { Footer, Header } from './layout'

function App() {

  return (
    <div className='mx-auto bg-black flex-col min-h-screen justify-between'>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
      </Routes>
      <Footer />
    </div>
    
    
  )
}

export default App
