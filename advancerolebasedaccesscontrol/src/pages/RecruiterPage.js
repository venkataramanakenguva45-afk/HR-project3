// src/pages/RecruiterPage.js
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api';

const RecruiterPage = () => {
  const [candidates, setCandidates] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchRecruiterData = async () => {
      try {
        const [candRes, appRes] = await Promise.all([
          api.get('/candidates'),
          api.get('/applications'), // fetch all applications if available
        ]);

        setCandidates(candRes.data);
        setApplications(appRes.data);
      } catch (err) {
        console.error('Error fetching recruiter data:', err.response || err);
      }
    };

    fetchRecruiterData();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <h2>Recruiter Page</h2>
        <p>This page is only accessible to Recruiter users.</p>

        <h4>Recruiter Actions:</h4>
        <ul>
          <li>View Candidate Applications</li>
          <li>Schedule Interviews</li>
          <li>Update Candidate Status</li>
        </ul>

        <h4>All Candidates:</h4>
        <ul>
          {candidates.map((cand) => (
            <li key={cand.id}>{cand.name} ({cand.email})</li>
          ))}
        </ul>

        <h4>All Applications:</h4>
        <ul>
          {applications.map((app) => (
            <li key={app.id}>
              Candidate ID: {app.candidate.id}, Job ID: {app.job.id}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecruiterPage;
