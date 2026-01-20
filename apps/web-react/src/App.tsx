import { useEffect, useState } from 'react';

function App() {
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
            <circle cx="50" cy="50" r="45" fill="#61dafb" />
            <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#222" strokeWidth="3" />
            <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#222" strokeWidth="3" transform="rotate(60 50 50)" />
            <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#222" strokeWidth="3" transform="rotate(120 50 50)" />
            <circle cx="50" cy="50" r="8" fill="#222" />
          </svg>
        </div>
        <h1>React</h1>
        <p className="subtitle">Turbo Polyglot</p>
        <div className={`status ${apiStatus === 'ok' ? 'online' : 'offline'}`}>
          <span className="dot"></span>
          {apiStatus === 'ok' ? 'API Connected' : 'API Offline'}
        </div>
        <p className="port">Running on port 5173</p>
      </div>
    </div>
  );
}

export default App;
