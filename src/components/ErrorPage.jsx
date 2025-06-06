import React from 'react';
import { Helmet } from 'react-helmet-async';

const ErrorPage = () => {
    return (
        <div className='footer footer-horizontal footer-center  text-base-content rounded p-10'>
            <Helmet>
                <title> Error</title>
                
            </Helmet>
        <h1 className='text-5xl font-extrabold '>Page Not Found!</h1>
        <p className='text-red-700 text-xl font-extrabold '>Error 404 </p>
    </div>
    );
};

export default ErrorPage;