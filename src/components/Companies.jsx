import React, { useState, useEffect } from 'react';
// import companies from '/companyData.json';

const Companies = () => {

    const [companies, setCompanies] = useState([]);

    useEffect(() => {
      fetch('/companyData.json')
        .then((res) => res.json())
        .then((data) => setCompanies(data));
    }, []);

    return (
        <div>
              <section className="py-12 px-4 bg-blue-50">
        <h2 className="text-3xl font-bold mb-8 text-cyan-800 text-center">Top Companies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
          {companies.map(company => (
            <div
              key={company.id}
              className="card bg-gradient-to-r from-cyan-700  to-cyan-950 text-white shadow-xl p-4 cursor-pointer hover:shadow-2xl transition"
            >
              {/* <img src={company.logo} alt={company.name} className="w-24 h-24 object-contain mx-auto mb-2" /> */}
              <h3 className="text-center text-xl font-medium">{company.name}</h3>
              <h3 className="text-center font-thin">a very well known {company.industry} company</h3>
              <h3 className="text-center text-xl font-medium">Availabe Jobs: {company.jobs.length}</h3>

            </div>
          ))}
        </div>
      </section>

        </div>
    );
};

export default Companies;