import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const Companies = () => {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetch('/companyData.json')
      .then((res) => res.json())
      .then((data) => setCompanies(data));
  }, []);

  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });

  return (
    <section className="py-12 px-4 bg-blue-50">
      <h2 className="text-3xl font-bold mb-8 text-cyan-800 text-center">Top Companies</h2>

      <div
        ref={containerRef}
        className="w-full cursor-pointer overflow-x-scroll flex space-x-6 px-4 pb-4 snap-x snap-mandatory"
      >
        {companies.map((company) => (
          <ScrollCard key={company.id} company={company} />
        ))}
      </div>
    </section>
  );
};

const ScrollCard = ({ company }) => {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({ target: cardRef });
  const x = useTransform(scrollYProgress, [0, 1], ['100px', '0px']);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={cardRef}
      onClick={() => navigate(`/${company.id}`)}
      className="min-w-[280px] sm:min-w-[300px] h-[200px] bg-gradient-to-br from-cyan-700 to-cyan-950 text-white rounded-xl p-4 shadow-xl snap-center flex flex-col justify-center hover:shadow-2xl transition-all duration-300"
      style={{ x, opacity }}
    >
      <h3 className="text-2xl font-semibold mb-4 text-center">{company.name}</h3>
      <p className="text-sm text-center">is an {company.industry} company</p>
      <p className="text-xs text-center mt-2">Available Jobs: {company.jobs.length}</p>
    </motion.div>
  );
};

export default Companies;
