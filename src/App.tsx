import { useEffect, useState } from 'react';
import { getData, ResponseData } from './api';

export default function App() {
  const [data, setData] = useState<ResponseData>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getData(controller.signal).then(setData).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        background: '#ffffff',
        padding: '36px 48px',
        borderRadius: '16px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08)',
        textAlign: 'center',
        border: '1px solid #e2e8f0'
      }}>
        <h1 style={{ color: '#0f172a', margin: '0 0 12px', fontSize: '32px' }}>
          {failed ? 'Failed to load data' : data?.greeting ?? 'Loading…'}
        </h1>
        <p style={{ color: '#64748b', margin: 0, fontSize: '15px' }}>
          Практическая работа № 7 — Развёртывание на GitHub Pages
        </p>
      </div>
    </main>
  );
}
