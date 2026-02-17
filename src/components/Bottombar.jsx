import { Heart, Home } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Bottombar = () => {
  return (
    <div>
      <div className=" justify-center items-center flex-row flex  gap-2">
        <div className="flex gap-2 items-center ">

          <Link to={"/"} className=' text-l flex flex-row items-center'>
            <Home className='sm:block ' />
            Homepage
          </Link>
        </div>
        <div className="flex gap-2 items-center ">

          <Link to={"/Favourites"} className=' text-l flex flex-row items-center'>
            <Heart />
            Favourites</Link>
        </div>
      </div>
    </div>
  )
}

export default Bottombar