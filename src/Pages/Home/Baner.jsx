import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import  img1 from '/banner1.png'
import  img2 from '/banner2.png'
import  img3 from '/banner3.png'

const Baner = () => {
    return (
        <>
            
  <Carousel

 animationHandler="fade" 
  autoPlay={true}
  infiniteLoop={true}
  interval={2000}
  >
                <div>
                    <img src={img1}/>
                 
                </div>
                <div>
                    <img src={img2} />
                
                </div>
                <div>
                    <img src={img3} />
                  
                </div>
            </Carousel>

       </>
    );
};

export default Baner;