import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';
import { Helmet } from 'react-helmet-async';

const HomeLayout = () => {
    return (
        <div>
            <Helmet>
                <title>JobHut / Home</title>
            </Helmet>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;