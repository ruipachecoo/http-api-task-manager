import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface HealthStatus {
  status: string;
  database: string;
  message?: string;
}

export function HomePage() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data: HealthStatus) => setHealth(data))
      .catch(() =>
        setHealth({ status: 'error', database: 'unreachable' })
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="card">
      <h1>Home</h1>
      <p className="subtitle">
        Task manager for the HTTP server with Node.js, TypeScript, Express, React, and PostgreSQL.
      </p>

      <div className="status-box">
        <h2>API Status</h2>
        {loading ? (
          <p>Checking connection...</p>
        ) : (
          <ul>
            <li>
              <strong>Server:</strong>{' '}
              <span className={health?.status === 'ok' ? 'badge ok' : 'badge err'}>
                {health?.status ?? 'unknown'}
              </span>
            </li>
            <li>
              <strong>PostgreSQL:</strong>{' '}
              <span
                className={
                  health?.database === 'connected' ? 'badge ok' : 'badge err'
                }
              >
                {health?.database ?? 'unknown'}
              </span>
            </li>
          </ul>
        )}
      </div>

      <div className="actions">
        <Link to="/tasks" className="btn-primary">
          Go to Tasks
        </Link>
      </div>
    </section>
  );
}
