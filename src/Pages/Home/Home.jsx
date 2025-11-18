import React from 'react';
import Baner from './Baner';
import HowItsWorks from './HowItsWorks';
import OurServices from './OurServices';
import OurBrands from './OurBrands';
import Reviews from './Reviews/Reviews';

const reviewsData=fetch('/Reviews.json').then(res=>res.json())


const Home = () => {
    return (
        <div >
        <Baner></Baner>
        <HowItsWorks></HowItsWorks>
        <OurServices></OurServices>
        <OurBrands></OurBrands>
        <Reviews reviewsData={reviewsData}></Reviews>
        </div>
    );
};

export default Home;