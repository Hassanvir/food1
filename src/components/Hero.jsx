import { Search } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Recipe from '../pages/Recipe';
import { getRandomColor } from './library/Utils';

const Hero = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async (item) => {
    const url = `https://tasty-api1.p.rapidapi.com/recipe/search?query=${item}`;
    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': 'b19c29d9d3msh04054fdd989924ep14f4a8jsn4e29316368fb',
        'x-rapidapi-host': 'tasty-api1.p.rapidapi.com',
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result.data);
      setRecipes(result.data.items);  // Set all items as recipes
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchRecipes = (e) => {
    e.preventDefault();
    fetchData(e.target[0].value);
  }

  useEffect(() => {
    fetchData("fish");
  }, []);

  return (
    <div className="flex flex-col ml-2 h-auto ">
      <div className="pt-6 ">
        <form onSubmit={handleSearchRecipes}>

          <label className="input input-bordered flex items-center ml-10 mr-10 gap-3 shadow outline-none ">
            <Search />
            <input
              type="text"
              className="justify-center items-center ml-10 mr-10 w-48 sm:w-96 "
              placeholder="Search...."
            />
          </label>
        </form>
      </div>
      <div className="mt-2 ">
        <p className="text-3xl font-bold ml-5">recipes</p>
        <p className="mt-2 ml-6">popular recipes</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 m-5 mr-8 ">
        {loading ? (
          // Skeleton loader while fetching data
          [...Array(9)].map((_, index) => (
            <div key={index} className="flex w-full flex-col gap-4">
              <div className="skeleton h-32 w-full"></div>
              <div className="skeleton h-4 w-28"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-full"></div>
            </div>
          ))
        ) : (
          // Display recipes after data is loaded
          recipes.map((data, index) => (
            <Recipe key={index} data={data} {...getRandomColor()} />
          ))
        )}
      </div>
    </div>
  );
};

export default Hero;
