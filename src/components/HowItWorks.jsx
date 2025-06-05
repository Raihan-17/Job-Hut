import React from 'react';
import { Links } from 'react-router';

const HowItWorks = () => {
    return (
        <div>
             <section className="py-12 px-4 bg-white rounded-xl my-3">
        <h2 className="text-3xl font-bold mb-8 text-center text-cyan-800">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">1. Browse Companies</h3>
            <p>Explore companies that are currently hiring.</p>
          </div>
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">2. Filter & Find Jobs</h3>
            <p>Use filters to narrow down roles that suit you best.</p>
          </div>
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">3. Apply Online</h3>
            <p>Send your resume directly to employers.</p>
          </div>
        </div>
        
      </section>
        </div>
    );
};

export default HowItWorks;