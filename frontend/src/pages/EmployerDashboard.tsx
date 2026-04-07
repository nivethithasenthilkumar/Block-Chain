import { useState, useEffect } from 'react';
import { Users, FileText, CheckCircle, Star, Plus } from 'lucide-react';

export default function EmployerDashboard() {
  const [workers, setWorkers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWorkers = async () => {
    try {
      const res = await fetch('/api/workers');
      if (res.ok) {
        setWorkers(await res.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleIssueRecord = async (workerDid: string) => {
    setLoading(true);
    try {
      await fetch('/api/work-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workerDid,
          employerId: 'EMP-001',
          jobType: 'Construction Site Phase 1',
          duration: '30 days',
          rating: 4.8,
          income: 18000
        })
      });
      await fetchWorkers(); // Refresh
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="dashboard-header" style={{ marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Employer Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage workers & issue credentials</p>
        </div>
        <button className="btn-primary" disabled={loading}>
          <Plus size={18} /> Issue Record API
        </button>
      </div>

      <div className="stats-grid" style={{ marginBottom: '3rem' }}>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}>
          <Users style={{ color: 'var(--accent-color)', marginBottom: '8px' }}/>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Workers</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{workers.length}</div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}>
          <FileText style={{ color: 'var(--accent-color)', marginBottom: '8px' }}/>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Records Issued</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {workers.reduce((acc, w) => acc + (w.totalRecords || 0), 0)}
          </div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}>
          <CheckCircle style={{ color: 'var(--accent-color)', marginBottom: '8px' }}/>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Verified IDs</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{workers.filter(w => w.verified).length}</div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}>
          <Star style={{ color: 'var(--accent-color)', marginBottom: '8px' }}/>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Avg Rating (Pool)</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {workers.length > 0 ? (workers.reduce((acc, w) => acc + (w.avgRating || 0), 0) / workers.length).toFixed(1) : '0.0'}
          </div>
        </div>
      </div>

      <div className="search-bar" style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Search workers by name, type, or city..." 
          className="glass-panel" 
          style={{ width: '100%', color: 'white', padding: '16px 24px', outline: 'none' }}
        />
      </div>

      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
        All Workers 
        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
          {workers.length} workers
        </span>
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {workers.map((worker) => (
          <div key={worker.did} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="profile-avatar" style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}>
                  {worker.fullName[0]}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {worker.fullName} <CheckCircle size={14} color="#10b981" />
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {worker.workerType} • {worker.city}
                  </p>
                </div>
              </div>
              <button 
                className="btn-outline" 
                style={{ fontSize: '0.875rem', padding: '8px 16px' }}
                onClick={() => handleIssueRecord(worker.did)}
                disabled={loading}
              >
                + Issue Check-in
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '0.875rem' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={14}/> {worker.totalRecords || 0} records</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#facc15' }}><Star size={14} fill="currentColor"/> {(worker.avgRating || 0).toFixed(1)}</div>
               <div style={{ color: 'var(--text-secondary)' }}>Total Paid: ₹{worker.totalIncome || 0}</div>
            </div>
            
            <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '4px' }}>
              DID: {worker.did}
            </div>
          </div>
        ))}
        {workers.length === 0 && (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            No registered workers found on the network.
          </div>
        )}
      </div>
    </div>
  );
}
