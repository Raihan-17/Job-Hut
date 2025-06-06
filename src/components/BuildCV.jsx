// components/BuildCV.jsx
import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useReactToPrint } from 'react-to-print';

const BuildCV = () => {
  const componentRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    skills: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'My_CV',
  });

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-6">
      <Helmet>
        <title>Build Your CV</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-center text-cyan-800 mb-6">Build Your CV</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* CV Form */}
        <form className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="input input-bordered w-full"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className="input input-bordered w-full"
          />
          <textarea
            name="education"
            placeholder="Education Details"
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
          />
          <textarea
            name="experience"
            placeholder="Work Experience"
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
          />
          <textarea
            name="skills"
            placeholder="Skills (comma separated)"
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
          />
          <button type="button " onClick={handlePrint} className="btn bg-cyan-800 text-white mt-4">
            Download as PDF
          </button>
        </form>

        {/* CV Preview */}
        <div ref={componentRef} className="bg-white shadow-lg rounded-lg p-6 text-gray-800">
          <h2 className="text-2xl font-bold">{formData.name || 'Your Name'}</h2>
          <p>{formData.email || 'your.email@example.com'}</p>
          <p>{formData.phone || '123-456-7890'}</p>
          <h1 className="my-4" />
          <h3 className="text-xl font-semibold">Education</h3>
          <p>{formData.education || 'Your education details go here.'}</p>
          <h3 className="text-xl font-semibold mt-4">Experience</h3>
          <p>{formData.experience || 'Your work experience goes here.'}</p>
          <h3 className="text-xl font-semibold mt-4">Skills</h3>
          <ul className="list-disc ml-5">
            {(formData.skills ? formData.skills.split(',') : ['Add skills here']).map((skill, index) => (
              <li key={index}>{skill.trim()}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BuildCV;
