import { ArrowRight, Shield, CheckCircle, Search, Smartphone, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  const steps = [
    { title: 'Register', desc: 'Download app, create digital identity with phone + Aadhaar' },
    { title: 'Work', desc: 'Complete jobs, employers issue verified work records on-chain' },
    { title: 'Build Profile', desc: 'Multiple records build your verifiable work passport' },
    { title: 'Verify', desc: 'Share QR code for instant blockchain verification' }
  ];

  const features = [
    { icon: <Shield />, text: 'Self-Sovereign Identity (Own your data)' },
    { icon: <CheckCircle />, text: 'Blockchain Verification (Tamper-proof)' },
    { icon: <Search />, text: 'Selective Disclosure (Privacy-first)' },
    { icon: <Smartphone />, text: 'Mobile-First Design (Works on basic phones)' },
    { icon: <Globe />, text: 'Offline & Multilingual Support' },
  ];

  return (
    <div>
      <div className="landing-hero">
        <h3 className="text-secondary" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '20px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', fontSize: '0.875rem' }}>
          <Shield size={16} /> Blockchain Powered
        </h3>
        <h1 className="landing-title">
          Verifiable Digital<br/>
          <span className="text-gradient">Work Identity</span>
        </h1>
        <p className="landing-subtitle">
          Building trust for informal workers through blockchain technology. Own your work history, unlock opportunities.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => navigate('/worker')}>
            Get Started <ArrowRight size={18} />
          </button>
          <button className="btn-outline">
            View Presentation
          </button>
        </div>
      </div>

      <div className="steps-container">
         <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>Simple 4-Step Process</h2>
         {steps.map((step, idx) => (
           <div key={idx} className="glass-panel step-card">
              <div className="step-number">{String(idx + 1).padStart(2, '0')}</div>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
              </div>
           </div>
         ))}
      </div>

      <div style={{ marginTop: '6rem', marginBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>Key Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '1000px' }}>
          {features.map((f, i) => (
             <div key={i} className="glass-panel" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
               <div className="stat-icon">{f.icon}</div>
               <span style={{ fontWeight: 500 }}>{f.text}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
