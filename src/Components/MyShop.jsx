import React, { useState } from 'react';
import Card from './Card';

const MyShop = ({ c }) => {
    const [obj, setObj] = useState(true)
    if (obj) {
        return (
            <div className='card p-2 bg-base-200 shadow-md border-1 border-success hover:border-2 p-3 '>
                <img src={c.strMealThumb} alt="" className='rounded object-center w-12 h-12' />
                <h3 className='card-title line-clamp-1'>{c.strMeal}</h3>
                <p>{c.strCategory}</p>
                <p>{c.strArea}</p>
                <p className='line-clamp-2'>{c.strInstructions}</p>
                <button onClick={()=>setObj(false)} className='btn btn-error'>Remove Me</button>
            </div>
        )
    }
};

export default MyShop;