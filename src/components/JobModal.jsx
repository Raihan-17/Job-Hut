import React from 'react';

const JobModal = ({ job, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[90%] max-w-xl shadow-lg relative">
        <h2 className="text-2xl font-bold mb-2">{job.title}</h2>
        <img src={job.bannerImage} alt={job.title} className="w-full h-40 object-cover rounded mb-3" />
        <p className="text-gray-700">{job.description}</p>
        <h4 className="font-semibold mt-3">Requirements:</h4>
        <ul className="list-disc list-inside text-sm text-gray-600">
          {job.requirements.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
        <div className="mt-4 flex justify-end space-x-2">
          <a
            href={job.website || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-800"
          >
            Apply
          </a>
          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-1 rounded hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobModal;
