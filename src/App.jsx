import React from 'react'
import Sidebar from './components/Sidebar'
import Homepage from './pages/Homepage'
import Favourites from './pages/Favourites'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div className='flex gap-20 md:gap-32 w-full h-screen'>
      <Sidebar />
      <div className="flex flex-col gap-4 w-full">

        <Routes >
          <Route path='/' element={<Homepage />} />
          <Route path='/Favourites' element={<Favourites />} />
        </Routes>
        <div className="block sm:hidden h-15">

        </div>
      </div>
    </div>
  )
}

export default App