import React from 'react';
import amazon_vector from '../../assets/brands/amazon_vector.png'
import amazon from '../../assets/brands/amazon.png'
import casio from '../../assets/brands/casio.png'
import moonstar from '../../assets/brands/moonstar.png'
import randstad from '../../assets/brands/moonstar.png'
import star from '../../assets/brands/star.png'
import starPeople from '../../assets/brands/start_people.png'
import Marquee from 'react-fast-marquee';

const SalesTeams = () => {
    const brand = [amazon_vector, amazon, casio, moonstar, randstad, star, starPeople]
    return (
        <div className='mt-10 mb-10'>
            <h1 className='font-bold text-center text-xl md:text-2xl text-secondary mb-10'>We've helped thousands of sales teams</h1>
            <Marquee>
                {
                    brand.map((logo, index) => <img key={index} src={logo} className='mr-5 ml-5 md:mr-10 md:ml-10 lg:mr-15 lg:ml-15' />)
                }
            </Marquee>
        </div>
    );
};

export default SalesTeams;