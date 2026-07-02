'use client';

import { useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedType, setSelectedType] = useState<'technical'|'behavioral'|'system-design'|'mixed'>('technical');
  const [selectedLevel, setSelectedLevel] = useState<'Junior'|'Mid-Level'|'Senior'|'Staff+'>("Mid-Level");
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  const avatarLetter = user?.email?.[0].toUpperCase() || 'U';
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';

  return (
    <div className="screen active">
      <nav>
        <div className="logo">
          PrepAI<span className="logo-dot"></span>
        </div>
        <div className="nav-r">
          <div className="user-chip" onClick={() => setCurrentPage('profile')}>
            <div className="avatar-sm">{avatarLetter}</div>
            <span className="user-name-sm">{displayName.split(' ')[0]}</span>
          </div>
          <button className="btn sm ghost" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </nav>

      <div className="dash-wrap">
        <div className="sidebar">
          <div className="sidebar-section-label">Menu</div>
          <div
            className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            <span className="nav-icon">🏠</span>Dashboard
          </div>
          <div
            className={`nav-item ${currentPage === 'new' ? 'active' : ''}`}
            onClick={() => setCurrentPage('new')}
          >
            <span className="nav-icon">🎙️</span>New Interview
          </div>
          <div
            className={`nav-item ${currentPage === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentPage('history')}
          >
            <span className="nav-icon">📋</span>My History
          </div>
          <div
            className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
            onClick={() => setCurrentPage('profile')}
          >
            <span className="nav-icon">👤</span>Profile
          </div>

          <div className="sidebar-footer">
            <div className="user-card-side">
              <div className="avatar-lg">{avatarLetter}</div>
              <div className="user-info-side">
                <div className="uname">{displayName}</div>
                <div className="uemail">{user?.email}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="main-content">
          {currentPage === 'home' && (
            <div>
              <div className="page-title">Welcome back, {displayName.split(' ')[0]} 👋</div>
              <div className="page-sub">Here's your interview journey</div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-label">Total Sessions</div>
                  <div className="stat-val" style={{ color: 'var(--v2)' }}>
                    0
                  </div>
                  <div className="stat-desc">interviews completed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Avg Score</div>
                  <div className="stat-val" style={{ color: 'var(--c1)' }}>
                    —
                  </div>
                  <div className="stat-desc">out of 100</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Best Score</div>
                  <div className="stat-val" style={{ color: 'var(--g1)' }}>
                    —
                  </div>
                  <div className="stat-desc">personal record</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Roles Practiced</div>
                  <div className="stat-val" style={{ color: 'var(--a1)' }}>
                    0
                  </div>
                  <div className="stat-desc">different positions</div>
                </div>
              </div>

              <div className="section-hd">
                <div className="section-title">Recent Interviews</div>
              </div>

              <div className="empty-state">
                <div className="empty-icon">🎙️</div>
                <div className="empty-title">No interviews yet</div>
                <div className="empty-sub">Start your first mock session to build confidence</div>
                <button className="btn primary" onClick={() => setCurrentPage('new')}>
                  Start First Interview →
                </button>
              </div>
            </div>
          )}

          {currentPage === 'new' && (
            <div>
              <div className="page-title">New Interview</div>
              <div className="page-sub">Configure your personalized session</div>

              <div className="setup-grid">
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input type="text" defaultValue={displayName} />
                </div>
                <div className="form-group">
                  <label className="form-label">Target Role</label>
                  <input type="text" placeholder="e.g. Senior Frontend Engineer" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tech Stack</label>
                <input type="text" placeholder="e.g. React, TypeScript, Node.js" />
              </div>

              <div className="form-group">
                <label className="form-label">Interview Type</label>
                <div className="type-grid">
                  <div className={`type-card ${selectedType === 'technical' ? 'on' : ''}`} onClick={() => setSelectedType('technical')}>
                    <div className="type-icon">⚙️</div>
                    <div className="type-lbl">Technical</div>
                  </div>
                  <div className={`type-card ${selectedType === 'behavioral' ? 'on' : ''}`} onClick={() => setSelectedType('behavioral')}>
                    <div className="type-icon">🤝</div>
                    <div className="type-lbl">Behavioral</div>
                  </div>
                  <div className={`type-card ${selectedType === 'system-design' ? 'on' : ''}`} onClick={() => setSelectedType('system-design')}>
                    <div className="type-icon">🏗️</div>
                    <div className="type-lbl">System Design</div>
                  </div>
                  <div className={`type-card ${selectedType === 'mixed' ? 'on' : ''}`} onClick={() => setSelectedType('mixed')}>
                    <div className="type-icon">🎯</div>
                    <div className="type-lbl">Mixed</div>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Experience Level</label>
                <div className="chip-row">
                  <div className={`chip ${selectedLevel === 'Junior' ? 'on' : ''}`} onClick={() => setSelectedLevel('Junior')}>Junior</div>
                  <div className={`chip ${selectedLevel === 'Mid-Level' ? 'on' : ''}`} onClick={() => setSelectedLevel('Mid-Level')}>Mid-Level</div>
                  <div className={`chip ${selectedLevel === 'Senior' ? 'on' : ''}`} onClick={() => setSelectedLevel('Senior')}>Senior</div>
                  <div className={`chip ${selectedLevel === 'Staff+' ? 'on' : ''}`} onClick={() => setSelectedLevel('Staff+')}>Staff+</div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Number of Questions</label>
                <select value={questionCount} onChange={(e) => setQuestionCount(parseInt(e.target.value))}>
                  <option value={3}>3 questions — quick</option>
                  <option value={5}>5 questions — standard</option>
                  <option value={8}>8 questions — thorough</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Job Description (optional)</label>
                <textarea placeholder="Paste job description for targeted questions..."></textarea>
              </div>

              <Link href={`/interview?type=${encodeURIComponent(selectedType)}&level=${encodeURIComponent(selectedLevel)}&count=${questionCount}`}>
                <button className="btn primary xl" style={{ width: '100%', marginTop: '8px' }}>
                  Generate & Start →
                </button>
              </Link>
            </div>
          )}

          {currentPage === 'history' && (
            <div>
              <div className="page-title">Interview History</div>
              <div className="page-sub">All your past sessions</div>

              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <div className="empty-title">No history yet</div>
                <div className="empty-sub">Complete your first interview to see it here</div>
                <button className="btn primary" onClick={() => setCurrentPage('new')}>
                  Start Interview →
                </button>
              </div>
            </div>
          )}

          {currentPage === 'profile' && (
            <div>
              <div className="page-title">Profile</div>
              <div className="page-sub">Your account details</div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '24px', marginBottom: '24px' }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--v1), var(--c1))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontSize: '28px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
                  {avatarLetter}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: '22px', fontWeight: '800', letterSpacing: '-0.3px' }}>
                    {displayName}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--muted2)', marginTop: '2px' }}>
                    {user?.email}
                  </div>
                </div>
              </div>

              <button className="btn danger" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
