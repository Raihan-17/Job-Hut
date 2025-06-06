import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import JobModal from '../components/JobModal'; 
import { Helmet } from 'react-helmet-async';

const CompanyDetail = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetch('/companyData.json')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === id);
        setCompany(found);
      });
  }, [id]);

  if (!company) return <div className='flex flex-col justify-center items-center '> <span className=" my-10  loading loading-bars loading-xl"></span></div> ;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Helmet>
        <title> JobHut-{company.name} </title>
      </Helmet>
      <h1 className="text-3xl font-bold text-cyan-800 mb-4">{company.name}</h1>
      <p className="text-gray-600 mb-2">{company.industry} | {company.location}</p>
      <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
        Visit Website
      </a>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Available Jobs</h2>
      <div className="space-y-4">
        {company.jobs.map(job => (
          <div key={job.id} className="bg-white shadow p-4 rounded-md border border-gray-200">
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-500">{job.jobType} | {job.salary}</p>
            <button
              onClick={() => setSelectedJob(job)}
              className="mt-2 px-4 py-1 bg-cyan-700 text-white rounded hover:bg-cyan-900"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {selectedJob && (
        <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </div>
  );
};

export default CompanyDetail;
