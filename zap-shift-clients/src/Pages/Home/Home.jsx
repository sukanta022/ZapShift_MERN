import React from 'react';
import Banner from './Banner';
import SalesTeams from './SalesTeams';
import Review from '../Review/Review';
const reviewPromise = fetch('./review.json').then(res => res.json())
const Home = () => {
    return (
        <div className='mt-5  flex flex-col spcae-y-20'>
            <Banner></Banner>
            <SalesTeams></SalesTeams>
            <Review reviewPromise={reviewPromise}></Review>
        </div>
    );
};

export default Home;