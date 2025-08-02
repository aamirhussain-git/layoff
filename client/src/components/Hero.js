import React from "react";

const Hero = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-center mb-4">🚀 ImmediateHire</h1>
      <p className="text-center max-w-xl mb-6">
        A platform for laid-off engineers (immediate joiners) to connect with recruiters looking for top talent without notice periods.
      </p>
      <div className="flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">I’m a Jobseeker</button>
        <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">I’m a Recruiter</button>
      </div>
    </div>
  );
};

export default Hero;
