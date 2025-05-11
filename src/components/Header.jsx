import React from 'react';
import Marquee from 'react-fast-marquee';
import Navbar from './Navbar';

const Header = () => {
    return (
        <div className='text-center '>
        <div className='text-5xl font-extrabold'>
          JOB <span className='text-cyan-700'> HUT</span>
        </div>
        <div className='flex w-11/12 mx-auto bg-white my-2'>
            <div><button className='btn bg-cyan-700 text-white w-30'>Latest Jobs</button></div>
         <Marquee className=' font-bold text-slate-500'>
            <p>Post: Backend web developer Deadline: 15/05/25 </p>
            <p className='mx-3'> Post: Laravel Developer Deadline: 22/05/25 </p>
            <p className='mx-3'>Post: MERN Stack WebDeveloper  Deadline: 04/06/25 </p>
            </Marquee>
        </div>
        <Navbar></Navbar>
      </div>
      
    );
};

export default Header;