import React from 'react';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Companies from './companies';
import Extra1 from './Extra1';
import Extra2 from './Extra2';

const Home = () => {
    return (
        <div className='w-11/12 mx-auto'>
         <Hero></Hero>
         <HowItWorks></HowItWorks>
         <Companies></Companies>
         <Extra1></Extra1>
         <Extra2></Extra2>

            
        </div>
    );
};

export default Home;