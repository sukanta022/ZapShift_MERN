import React, { use } from 'react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import ReviewCard from './ReviewCard';
const Review = ({reviewPromise}) => {
    const reviews = use(reviewPromise)
    
    return (
        <div className=''>
            <div className='text-center space-y-2 mb-8'>
                <h1 className='font-bold text-center text-xl md:text-2xl text-secondary'>What our customers are sayings</h1>
                <p className='text-primary'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and <br></br>strengthen your body with ease!</p>
            </div>
            <div>
                    <Swiper
                        loop={true}
                        effect={'coverflow'}
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={3}
                        coverflowEffect={{
                            rotate: 30,
                            stretch: '50%',
                            depth: 50,
                            modifier: 1,
                            slideShadows: true,
                            scale: 0.75
                        }}
                        autoplay={{ 
                            delay: 1000,
                            disableOnInteraction: false
                        }}
                        pagination={true}
                        modules={[EffectCoverflow, Autoplay]}
                        className="mySwiper"
                    >
                        
                        {
                            reviews.map(data => <SwiperSlide key={data.id}> <ReviewCard data={data}></ReviewCard> </SwiperSlide>)
                        }
                    </Swiper>
                
            </div>
        </div>
    );
};

export default Review;