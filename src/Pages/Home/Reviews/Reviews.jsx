import React, { use } from 'react';
import img from '../../../assets/customer-top.png'

import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewsCard from './ReviewsCard';


const Reviews = ({reviewsData}) => {
    const reviewData=use(reviewsData)
    return (
        <div className='w-11/12 mx-auto my-20 space-y-3'>
            <img className='mx-auto' src={img} alt="" />

            <h1 className='font-extrabold text-[40px] text-center'>What our customers are sayings</h1>
            <p className='text-center'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>

              <Swiper
                  loop={true}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'3'}
        coverflowEffect={{
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale:0.75,
       
          slideShadows: true,
        }}
        pagination={true}
         autoplay={{
                delay: 1500,
                disableOnInteraction: false,
            }}
        modules={[EffectCoverflow, Pagination,Autoplay]}
        className="mySwiper my-10"
      >

        {
           reviewData.map(data=> <SwiperSlide key={data.id}>
         <ReviewsCard  data={data}></ReviewsCard>
        </SwiperSlide>)
        }
       
  
      </Swiper>
            
        </div>
    );
};

export default Reviews;