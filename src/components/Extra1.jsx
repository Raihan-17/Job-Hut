import React from 'react';
import person1 from '/intern1.jpg';
import person2 from '/intern2.jpg';

const Extra1 = () => {
    return (
        <div>
             <section className="py-12 px-4 bg-white rounded-xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-cyan-800">Success Stories</h2>
        <div className="max-w-2xl mx-auto card bg-base-100 shadow-md p-6">
          <p className="italic mb-4">“JobHut helped me secure my dream job quickly and easily!”</p>
          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-12 rounded-full">
                <img src={person2} alt="User" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold">Alex Johnson</h4>
              <p className="text-sm text-gray-500">Product Manager at InnovateX</p>
            </div>
          </div>
        </div>

        <div className="mt-4 max-w-2xl mx-auto card bg-base-100 shadow-md p-6">
          <p className="italic mb-4">“It was really very easy to use.JobHut helped me build my confidence!”</p>
          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-12 rounded-full">
                <img src={person1} alt="User" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold">Cuba Michale</h4>
              <p className="text-sm text-gray-500">Software Developer at ZenTeck</p>
            </div>
          </div>
        </div>
      </section>
        </div>
    );
};

export default Extra1;