import { useState, useEffect } from 'react';
import { Briefcase, Clock, Star, IndianRupee, QrCode, TrendingUp, Wallet } from 'lucide-react';

export default function WorkerDashboard() {
  const [workerDid, setWorkerDid] = useState<string | null>(localStorage.getItem('workerDid'));
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchProfile = async (did: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/worker/${encodeURIComponent(did)}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (workerDid) {
      fetchProfile(workerDid);
    }
  }, [workerDid]);

  const handleRegistermock = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Dhatchayani',
          phone: '+91-9876543210',
          aadhaar: 'XXXX-XXXX-4567',
          workerType: 'Construction',
          city: 'Mumbai'
        })
      });
      const json = await res.json();
      if (json.did) {
        localStorage.setItem('workerDid', json.did);
        setWorkerDid(json.did);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  if (!workerDid) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '10vh' }}>
        <Wallet size={64} style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No Identity Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You need to register to create your Decentralized Identity.</p>
        <button className="btn-primary" onClick={handleRegistermock} disabled={loading}>
          {loading ? 'Registering On-chain...' : 'Create Mock Identity'}
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {data?.worker?.fullName || 'Worker'}</p>
        </div>
        <div className="profile-avatar">
          {data?.worker?.fullName ? data.worker.fullName[0] : 'W'}
        </div>
      </div>

      <div className="did-banner">
        <Wallet size={20} />
        DID: <span style={{ color: 'var(--text-primary)' }}>{workerDid}</span>
      </div>

      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon"><Briefcase /></div>
          <div className="stat-info">
            <h4>Work Records</h4>
            <p>{data?.stats?.totalRecords || 0}</p>
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-icon"><Clock /></div>
          <div className="stat-info">
            <h4>Experience</h4>
            <p>{data?.stats?.experienceMonths || 0} mo</p>
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-icon"><Star /></div>
          <div className="stat-info">
            <h4>Avg Rating</h4>
            <p>{data?.stats?.avgRating || '0.0'}</p>
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-icon"><IndianRupee /></div>
          <div className="stat-info">
            <h4>Monthly Income</h4>
            <p>₹{data?.stats?.totalIncome || 0}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
        <button className="glass-panel" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
          <QrCode /> Share QR
        </button>
        <button className="glass-panel" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <TrendingUp /> View Analytics
        </button>
      </div>

      <div className="records-section">
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
          Work History 
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
            {data?.records?.length || 0} records
          </span>
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data?.records && data.records.length > 0 ? (
            data.records.map((rec: any) => (
              <div key={rec.id} className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>{rec.jobType}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Duration: {rec.duration}</p>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#facc15' }}><Star size={16} fill="currentColor"/> {rec.rating}</div>
                  <div style={{ fontWeight: 600 }}>₹{rec.income}</div>
                  <div style={{ fontSize: '0.75rem', color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 8px', borderRadius: '4px' }}>✓ Verified On-chain</div>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
              No work records found. Employers can issue these to your DID.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
