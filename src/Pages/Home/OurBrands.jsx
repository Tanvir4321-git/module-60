import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'

import img1 from '../../assets/brands/casio.png'
import img2 from '../../assets/brands/amazon.png'
import img3 from '../../assets/brands/moonstar.png'
import img4 from '../../assets/brands/randstad.png'
import img5 from '../../assets/brands/star.png'
import img6 from '../../assets/brands/start_people.png'
import { Autoplay } from 'swiper/modules';

const OurBrands = () => {
    return (
        <Swiper
            loop={true}
            slidesPerView={4}
            centeredSlides={true}
            spaceBetween={30}
            grabCursor={true}
            autoplay={{
                delay: 1500,
                disableOnInteraction: false,
            }}
              modules={[Autoplay]}
            className='mb-8'


        >
            <SwiperSlide><img src={img1} alt="" /></SwiperSlide>
            <SwiperSlide><img src={img2} alt="" /></SwiperSlide>
            <SwiperSlide><img src={img3} alt="" /></SwiperSlide>
            <SwiperSlide><img src={img4} alt="" /></SwiperSlide>
            <SwiperSlide><img src={img5} alt="" /></SwiperSlide>
            <SwiperSlide><img src={img6} alt="" /></SwiperSlide>

        </Swiper>
    );
};

export default OurBrands;