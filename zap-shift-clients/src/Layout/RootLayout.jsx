import React from 'react';
import Navbar from '../Pages/Shared/Navbar';
import Logo from '../Pages/Shared/Logo';
import Footer from '../Pages/Shared/Footer';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
        <div className='w-11/12 mx-auto flex flex-col min-h-screen'>
            <Navbar></Navbar>
            <div className='flex-1'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;