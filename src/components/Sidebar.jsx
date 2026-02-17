import React from 'react'
import logo from '../assets/logo.svg'
import s from '../assets/mobile-logo.svg'
import { Link } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import { Heart, Home } from 'lucide-react'


const Sidebar = () => {
    return (
        <div className='h-screen bg-slate-50 w-28 md:w-60 sm:block hidden bottom  '>
            <div className="w-full">

                <img src={logo} className='hidden md:block' alt="logo" />
                <img src={s} className='sm:block md:hidden ' width={100} height={200} alt="logo" />
            </div>

            <div className=" mt-10 flex-col flex  gap-2">
                <div className="flex gap-2 items-center ">

                    <Link to={"/"} className=' text-2xl flex flex-row items-center'>
                        <Home className='sm:block ' />
                        Homepage
                    </Link>
                </div>
                <div className="flex gap-2 items-center ">

                    <Link to={"/Favourites"} className=' text-2xl flex flex-row items-center'>
                        <Heart />
                        Favourites</Link>
                </div>
            </div>

        </div>
    )
}

export default Sidebar