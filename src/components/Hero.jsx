import React from 'react';
import phudu from '/Heroimage.jpg';

const Hero = () => {
    return (
        <div>
            <section className="hero py-12 px-4 flex flex-col lg:flex-row justify-between items-center bg-white rounded-xl">
        <div className="max-w-xl space-y-4">
          <h1 className="text-4xl font-bold text-cyan-800">Find Your Dream Job Today</h1>
          <p className="text-lg text-slate-600 ">Explore thousands of job opportunities from trusted companies.</p>
          <button className="btn bg-cyan-700 text-white mt-4">Browse Jobs</button>
        </div>
       <div> <img src={phudu} alt="Job search" className="w-full max-w-sm mt-8 md:mt-0 rounded-xl" /></div>
      </section>
        </div>
    );
};

export default Hero;