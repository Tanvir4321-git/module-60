import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Pages/Shared/Header';
import Footer from '../Pages/Shared/Footer';

const RootLayout = () => {
    return (
        <div className='bg-[#eaeced]'>
            <Header></Header>

            <main >
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;