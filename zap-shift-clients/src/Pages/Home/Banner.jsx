import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import banner1 from '../../assets/banner/banner1.png'
import banner2 from '../../assets/banner/banner2.png'
import banner3 from '../../assets/banner/banner3.png'
import { Link } from 'react-router';
const Banner = () => {
    return (
        <div>
            <Carousel autoPlay={true} infiniteLoop={true}>
                <div className='relative'>
                    <img src={banner1} alt="" />
                    <div className="flex gap-3 absolute bottom-[100px] left-[107px]">
                        <Link className='btn rounded-3xl bg-[#CAEB66]'>Track your percel</Link>
                        <Link className='btn'>Be a rider</Link>
                    </div>
                </div>
                <div>
                    <img src={banner2} alt="" />
                    <div className="flex gap-3 absolute bottom-[100px] left-[107px]">
                        <Link className='btn rounded-3xl bg-[#CAEB66]'>Track your percel</Link>
                        <Link className='btn'>Be a rider</Link>
                    </div>
                </div>
                <div>
                    <img src={banner3} alt="" />
                    <div className="flex gap-3 absolute bottom-[100px] left-[107px]">
                        <Link className='btn rounded-3xl bg-[#CAEB66]'>Track your percel</Link>
                        <Link className='btn'>Be a rider</Link>
                    </div>
                </div>
            </Carousel>
        </div>
    );
};

export default Banner;