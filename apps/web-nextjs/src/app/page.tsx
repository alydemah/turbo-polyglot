'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    fetch('http://localhost:3000/api/health')
      .then((res) => res.json())
      .then((data) => setApiStatus(data.data.status))
      .catch(() => setApiStatus('offline'));
  }, []);

  return (
    <div className="container">
      <div className="card">
        <div className="logo">
          <svg viewBox="0 0 100 100" width="80" height="80">
            <circle cx="50" cy="50" r="45" fill="#000" />
            <text x="50" y="62" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold">N</text>
          </svg>
        </div>
        <h1>Next.js</h1>
        <p className="subtitle">Turbo Polyglot</p>
        <div className={`status ${apiStatus === 'ok' ? 'online' : 'offline'}`}>
          <span className="dot"></span>
          {apiStatus === 'ok' ? 'API Connected' : 'API Offline'}
        </div>
        <p className="port">Running on port 3100</p>
      </div>
    </div>
  );
}
