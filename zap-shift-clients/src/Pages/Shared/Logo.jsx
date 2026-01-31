import React from 'react';
import logo from '../../assets/logo.png'
const Logo = () => {
    return (
        <div className='flex justify-center items-center gap-[-2] w-fit'>
            <img src={logo} alt="" />
            <p className='text-2xl mt-3 font-bold text-primary'>ZapShift</p>
        </div>
    );
};

export default Logo;