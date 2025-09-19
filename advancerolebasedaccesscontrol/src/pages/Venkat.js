// src/pages/Venkat.js
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api';

const Venkat = () => {
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [candRes, jobRes] = await Promise.all([
          api.get('/candidates'),
          api.get('/jobs'),
        ]);
        setCandidates(candRes.data);
        setJobs(jobRes.data);
      } catch (err) {
        console.error('Error fetching admin data:', err.response || err);
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <h2>Admin Page</h2>
        <p>This page is only accessible to Admin users.</p>

        <h4>Admin Actions:</h4>
        <ul>
          <li>Manage Users</li>
          <li>View All Resources</li>
          <li>Assign Roles</li>
        </ul>

        <h4>All Candidates:</h4>
        <ul>
          {candidates.map((cand) => (
            <li key={cand.id}>{cand.name} ({cand.email})</li>
          ))}
        </ul>

        <h4>All Jobs:</h4>
        <ul>
          {jobs.map((job) => (
            <li key={job.id}>{job.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Venkat;
