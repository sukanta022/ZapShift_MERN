import React from 'react';
import Logo from '../Pages/Shared/Logo';
import { Outlet } from 'react-router';
import authImg from '../assets/authImage.png'
const AuthLayout = () => {
    return (
        <div className='w-full flex min-h-screen bg-white'>
            <div className='w-2/3 flex-col p-12'>
                <div className="">
                    <Logo></Logo>
                </div>
                
                <div className='flex justify-center items-center'>
                    <Outlet></Outlet>
                </div>
            </div>
            <div className='w-1/3 bg-[#FAFDF0] flex justify-center items-center'>
                <img src={authImg} alt="" />
            </div>
        </div>
    );
};

export default AuthLayout;