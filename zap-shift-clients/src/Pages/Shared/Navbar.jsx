import React from 'react';
import { Link, NavLink } from 'react-router';
import Logo from './Logo';

const Navbar = () => {
    const navList = <>
        <li><NavLink>Service</NavLink></li>
        <li><NavLink to={'/Coverage'}>Coverage</NavLink></li>
        <li><NavLink>About US</NavLink></li>
        <li><NavLink>Pricing</NavLink></li>
        <li><NavLink>Be a Rider</NavLink></li>
    </>
    return (
        <div className="navbar bg-white shadow-sm text-primary rounded-lg p-3">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navList}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl scale-75 lg:scale-100"><Logo></Logo></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navList}
                </ul>
            </div>
            <div className="navbar-end gap-2">
                <Link className='btn'>Sign in</Link>
                <Link className='btn bg-[#CAEB66]'>Be a Rider</Link>
            </div>
        </div>
    );
};

export default Navbar;