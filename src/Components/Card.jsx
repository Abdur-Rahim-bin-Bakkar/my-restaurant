import React, { useState } from 'react';

const Card = ({info,addCard}) => {
    const [onCard, setOnCard] = useState(false)
    return (
        <div className={`card p-2 ${onCard? "bg-success" :"bg-base-200"} shadow-md border-1 border-success hover:border-2`}>
            <img src={info.strMealThumb} alt="" className='rounded object-center' />
            <div className="card-body">
                <h3 className='card-title line-clamp-1'>{info.strMeal}</h3>
                <p>{info.strCategory}</p>
                <p>{info.strArea}</p>
                <p className='line-clamp-2'>{info.strInstructions}</p>
                <a href={info.strYoutube} target='_blank' className='btn btn-warning font-bold ' title='see video in youtube'>Review and Recipes</a>
                <button className={`btn ${onCard?"btn-error" : 'btn-success'} text-white`} onClick={()=>{
                    if(!onCard){
                        addCard(info)
                    }
                    else{
                        addCard([])
                    }
                    setOnCard(!onCard)
                }}>{onCard? "Remove Card" :"ADD to Card"}<i class="fa-solid fa-cart-shopping"></i></button>
            </div>
        </div>
    );
};

export default Card;