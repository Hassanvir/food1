import React from 'react'
import Bottombar from '../components/Bottombar'
import Recipe from './Recipe';
import erroe from '../assets/404.svg'
import { getRandomColor } from '../components/library/Utils';

const Favourites = () => {
    const favourites = JSON.parse(localStorage.getItem('favourites'));
    return (

        <div className='h-screen w-full  justify-between '>
            <p className='text-5xl font-bold'>Favourites</p>
            <div className="">

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6 m-5 mr-8 '>
                  {favourites.map((data) => (
                        <Recipe key={data.name} data={data} {...getRandomColor()} />))}
                </div>
                {favourites.length === 0 && (<div >
                    <img src={erroe}alt="" className='w-[70vw] h-[90vh]'/>
                </div>)}

            </div>
            <div className=" sm:hidden block bg-white justify-center items-center ">
                <Bottombar />
            </div>
        </div>

    )
}

export default Favourites