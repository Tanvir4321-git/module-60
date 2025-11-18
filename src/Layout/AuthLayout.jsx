import React from 'react';
import Logo from '../Components/Logo';
import { Outlet } from 'react-router';
import img from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <Logo></Logo>
            <div className='flex items-center justify-end'>
                <div className='w-1/2'>

                <Outlet></Outlet>
                </div>
                <div className='w-1/2'>

                <img src={img} alt="" />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;