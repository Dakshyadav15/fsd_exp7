import { useState, useEffect } from 'react';
import { healthService } from '../services/api';

export default function HealthMonitor() {
  const [status, setStatus] = useState('checking');
  const [info, setInfo] = useState(null);

  const checkHealth = async () => {
    setStatus('checking');
    try {
      const res = await healthService.check();
      setInfo(res.data);
      setStatus('online');
    } catch {
      setStatus('offline');
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`health-badge health-badge--${status}`} onClick={checkHealth} title="Click to refresh">
      <span className="health-dot" />
      <span>API {status === 'checking' ? 'Checking...' : status === 'online' ? 'Online' : 'Offline'}</span>
      {info && <span className="health-time">{new Date(info.timestamp).toLocaleTimeString()}</span>}
    </div>
  );
}
