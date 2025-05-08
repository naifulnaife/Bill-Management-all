
import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';

const AuthLayout = () => {
    return (
        <div className='bg-gradient-to-r from-[#0f4c81] to-[#00bcd4] min-h-screen'>
            <header className='mx-auto'>
                <Navbar></Navbar>
            </header>
            <main className='w-11/12 mx-auto py-5  lg:min-h-[calc(100vh-400px)]'>
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default AuthLayout;
