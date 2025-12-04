import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannerImg1 from '../../assets/banner/banner1.png';
import bannerImg2 from '../../assets/banner/banner2.png';
import bannerImg3 from '../../assets/banner/banner3.png';

const Baner = () => {
    return (

        <div className='z-50'>
            <Carousel

                autoPlay={true}
                infiniteLoop={true}
                interval={3000}
                animationHandler="fade"


            >
                <div >
                    <img src={bannerImg1} />
                </div>
                <div>
                    <img src={bannerImg2} />
                </div>
                <div>
                    <img src={bannerImg3} />
                </div>
            </Carousel>
        </div>
    );
};

export default Baner;