import React, { useEffect, useState } from 'react'
import Bottombar from '../components/Bottombar'
import Hero from '../components/Hero'

const Homepage = () => {
   
    return (
        <div className="">

            <div className=' h-screen w-full flex flex-col justify-between '>
                <div className=" ">
                    <Hero />
                </div>
                <div className=" sm:hidden block bg-white justify-center items-center fixed bottom-0 z-50 w-full pt-2 ">
                    <Bottombar />
                </div>
            </div>
        </div>
    )
}

export default Homepage