import React, { use, useState } from 'react';
import Card from './Card';
import MyShop from './MyShop';

const CardContainer = ({ ftechData }) => {
    const data = use(ftechData)
    // console.log(data.meals)
    const [myCard, setMyCard] = useState([])
    function addCard(cardInfo) {
        let newInfo = [...myCard]
        if(!newInfo.includes(cardInfo) && cardInfo.length !==0){
            newInfo.push(cardInfo)
        }
        setMyCard(newInfo)
    }
    return (
        <div className="flex w-full flex-col-reverse md:flex-row">
            <div className='grid md:grid-cols-3 gap-3  p-5  md:w-[75%]'>
                {
                    data.meals.map(d => {
                        return (
                            <Card key={d.idMeal} addCard={addCard} info={d}></Card>
                        )
                    })
                }
            </div>

            <div className="md:w-[25%] bg-amber-50 p-5">
                <h2 className='text-xl font-bold'>MY Items </h2>
                <div className="flex flex-wrap gap-3">
                    {
                        myCard.map(c => {
                            return (
                                <MyShop c={c}></MyShop>
                            )
                        })
                    }
                </div>
                <button className='btn btn-error my-3' onClick={() => {
                    setMyCard([])
                }}>Cleare All</button>
            </div>
        </div>
    );
};

export default CardContainer;