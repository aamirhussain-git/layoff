import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Welcome to ImmediateHir</h1>
      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
        onClick={() => navigate('/jobseeker')}
      >
        I’m a Jobseeker
      </button>
      <button
        className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
        onClick={() => navigate('/recruiter')}
      >
        I’m a Recruiter
      </button>
      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
        onClick={() => navigate('/jobseekers-list')}
      >
        List jobseeker
      </button>
      <Link
          to="/jobseekers-list"
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          View Jobseekers
        </Link>
    </div>
  );
}

export default Home;
