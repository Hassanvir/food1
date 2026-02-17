import React, { useState } from 'react'
import { Heart, HeartPulse, Soup } from 'lucide-react'


const Recipe = ({ data, bg, badge }) => {

    const [isFavourite, setIsFavourite] = useState(localStorage.getItem('favourites')?.includes(data.name) || false);

    const addToFav = () => {
        let favourites = JSON.parse(localStorage.getItem('favourites')) || [];
        const isRecipeInFav = favourites.some((fav) => fav.name === data.name);

        if (isRecipeInFav) {
            favourites = favourites.filter((fav) => fav.name !== data.name);
            setIsFavourite(false);
        } else {
            favourites.push(data);
            setIsFavourite(true);
        }
        localStorage.setItem('favourites', JSON.stringify(favourites));
    }

    return (
        <div className={`${bg}  flex-col rounded-2xl shadow-lg  p-3 relative`}>
            <a href={`https://www.youtube.com/results?search_query=${data.name}+recipe`} target='_blank' className='relative h-32'>
                <img src={data.thumbnail_url} alt="" className=' rounded-xl cursor-pointer truncate object-cover' />
                <div className="bg-white rounded-full absolute bottom-2 left-2 flex items-center p-2 cursor-default gap-1 text-sm">
                    <Soup />servings
                </div>
                <div className="absolute top-2 right-2 flex w-7 h-7 bg-white rounded-full"
                    onClick={(e) => { e.preventDefault(); addToFav() }} >

                {!isFavourite && <Heart className='justify-center items-center pl-1 pt-1 hover:text-red-400 hover:fill-red-500 cursor-pointer' />}

               {isFavourite &&     <Heart className='justify-center items-center pl-1 pt-1 text-red-400 fill-red-500 cursor-pointer' />}
                    </div>
            </a>
            <div className="">
                <p className='font-bold pt-1 '>{data.name}</p>
            </div>
            <p className='mt-2 mb-3'>{data.credits[0].name || "To be displayed... :)"}</p>
            <div className="flex gap-3 flex-wrap">
                <div className={`flex ${badge} rounded-xl justify-center items-center gap-1 pl-1 pr-1`}>
                    <HeartPulse size={16} className='' />
                    <span className=''>{data.tags[0]}</span>
                </div>
                <div className={`flex ${badge} rounded-xl justify-center items-center gap-1 pl-1 pr-1`}>
                    <HeartPulse />
                    <span>{data.tags[1]}</span>
                </div>
            </div>
        </div>

    )
}

export default Recipe