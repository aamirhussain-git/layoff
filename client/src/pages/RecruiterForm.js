import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
  
function RecruiterForm() {
    
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const [form, setForm] = useState({
    companyName: '',
    recruiterName: '',
    email: '',
    jobTitle: '',
    jobType: '',
    jobDescription: '',
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {

    e.preventDefault();
    if (!form.companyName || !form.email || !form.recruiterName || !form.jobTitle || !form.jobType || !form.jobDescription) {
      setStatusMessage("❗ Please fill all required fields");
      return;
    }
    try {
      
      setLoading(true);
      setStatusMessage("");

      const res = await axios.post('http://localhost:5000/api/recruiters', form);

      if (res.status === 201) {
        setStatusMessage("✅ Recuriter form submitted successfully!");
        setForm({});
      } else {
        setStatusMessage("❌ Submission failed.");
      }
    } catch (err) {
      setStatusMessage("❌ Submission error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow rounded">
      <button onClick={() => navigate("/")} 
        className="mb-4 text-blue-600 underline hover:text-blue-800"> ← Back to Home
      </button>
      <h2 className="text-xl font-bold mb-4 text-center">Recruiter Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { name: 'companyName', label: 'Company Name' },
          { name: 'recruiterName', label: 'Recruiter Name' },
          { name: 'email', label: 'Email' },
          { name: 'jobTitle', label: 'Job Title' },
          { name: 'jobType', label: 'Job Type'},
          { name: 'jobDescription', label: 'Job Description' },
        ].map((field) => (
          <input
            key={field.name}
            name={field.name}
            placeholder={field.label}
            value={form[field.name] || ''}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
        ))}
         <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>

      {statusMessage && (
        <div className="mt-2 text-sm text-center text-red-500">
          {statusMessage}
        </div>
      )}
      </form>
    </div>
  );
}

export default RecruiterForm;
