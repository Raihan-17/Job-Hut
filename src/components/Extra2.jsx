import React from 'react';

const Extra2 = () => {
    return (
        <div>
             <section className="py-10 px-4 bg-blue-100 rounded-xl mt-2">
        <h2 className="text-3xl font-bold mb-4 text-center text-cyan-800">Stay Updated</h2>
        <p className="text-center mb-6">Subscribe to our newsletter for the latest job updates.</p>
        <div className="flex justify-center">
          <div className="form-control w-full max-w-md">
            <div className="input-group flex">
              <input type="email" placeholder="Enter your email" className="input input-bordered w-full " />
              <button className="btn bg-cyan-700 text-white">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
        </div>
    );
};

export default Extra2;