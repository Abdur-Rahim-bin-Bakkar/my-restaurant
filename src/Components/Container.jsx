import React, { Suspense } from 'react';
import CardContainer from './CardContainer';

const Container = ({ latter, latterOrName,name }) => {
    const ftechData = fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${latter}`)
        .then(res => res.json())
    const ftechData2 = fetch(`https://themealdb.com/api/json/v1/1/search.php?s=${name}`)
    // console.log(name)
        .then(res => res.json())
    if (latterOrName) {

        return (
            <div>
                <Suspense fallback={<span className="loading loading-bars loading-xl fixed top-[50%] left-[50%]"></span>}>
                    <CardContainer ftechData={ftechData}></CardContainer>
                </Suspense>
            </div>
        );
    }
    else{
        return(
            <div className="">
                <Suspense fallback={<span className="loading loading-bars loading-xl fixed top-[50%] left-[50%]"></span>}>
                    <CardContainer ftechData={ftechData2}></CardContainer>
                </Suspense>

            </div>
        )
    }


};

export default Container;