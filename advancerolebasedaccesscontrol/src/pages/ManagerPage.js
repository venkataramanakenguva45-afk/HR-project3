// src/pages/ManagerPage.js
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api';

const ManagerPage = () => {
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchManagerData = async () => {
      try {
        const [candRes, jobRes, appRes] = await Promise.all([
          api.get('/candidates'),
          api.get('/jobs'),
          api.get('/applications'),
        ]);

        setCandidates(candRes.data);
        setJobs(jobRes.data);
        setApplications(appRes.data);
      } catch (err) {
        console.error('Error fetching manager data:', err.response || err);
      }
    };

    fetchManagerData();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <h2>Manager Page</h2>
        <p>This page is only accessible to Manager users.</p>

        <h4>Manager Actions:</h4>
        <ul>
          <li>View Team Reports</li>
          <li>Approve Requests</li>
          <li>Manage Projects</li>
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

export default ManagerPage;
