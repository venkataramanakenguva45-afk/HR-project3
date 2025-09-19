// src/pages/Dashboard.js
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        if (user.role === 'Admin' || user.role === 'Manager') {
          const jobRes = await api.get('/jobs');
          setJobs(jobRes.data);
        }

        if (user.role === 'Admin' || user.role === 'Recruiter') {
          const candidateRes = await api.get('/candidates');
          setCandidates(candidateRes.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err.response || err);
      }
    };

    fetchData();
  }, [user]);

  return (
    <div>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <h2>Dashboard</h2>
        {user && (
          <p>
            Logged in as <strong>{user.email}</strong> with role <strong>{user.role}</strong>
          </p>
        )}
        <p>Select a page from the navigation menu based on your role.</p>

        {jobs.length > 0 && (
          <div>
            <h4>Jobs:</h4>
            <ul>
              {jobs.map((job) => (
                <li key={job.id}>{job.title}</li>
              ))}
            </ul>
          </div>
        )}

        {candidates.length > 0 && (
          <div>
            <h4>Candidates:</h4>
            <ul>
              {candidates.map((cand) => (
                <li key={cand.id}>{cand.name} ({cand.email})</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
