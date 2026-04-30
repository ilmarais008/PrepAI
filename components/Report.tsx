'use client';

import { useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const STORAGE_KEY = 'prepai-latest-interview';

export default function Report() {
  const [user, setUser] = useState<any>(null);
  const [result, setResult] = useState<any | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push('/');
      } else {
        setUser(currentUser);
      }
    });

    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setResult(JSON.parse(saved));
      }
    }
  }, []);

  if (!result) {
    return (
      <div className="screen active">
        <nav>
          <div className="logo">
            PrepAI<span className="logo-dot"></span>
          </div>
          <div className="nav-r">
            <Link href="/dashboard">
              <button className="btn sm">← Dashboard</button>
            </Link>
            <Link href="/interview">
              <button className="btn sm primary">New Interview</button>
            </Link>
          </div>
        </nav>
        <div className="fb-wrap">
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '32px', fontWeight: '800', marginBottom: '10px' }}>
              No saved interview result
            </div>
            <div style={{ color: 'var(--muted2)', fontSize: '16px', marginBottom: '24px' }}>
              Complete an interview first to see your personalized feedback report.
            </div>
            <Link href="/interview">
              <button className="btn primary">Start Interview</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const scorePercentage = (result.overallScore / 100) * 390;

  return (
    <div className="screen active">
      <nav>
        <div className="logo">
          PrepAI<span className="logo-dot"></span>
        </div>
        <div className="nav-r">
          <Link href="/dashboard">
            <button className="btn sm">← Dashboard</button>
          </Link>
          <Link href="/interview">
            <button className="btn sm primary">New Interview</button>
          </Link>
        </div>
      </nav>

      <div className="fb-wrap">
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '32px',
              fontWeight: '800',
              letterSpacing: '-0.5px',
              marginBottom: '6px',
            }}
          >
            Interview Complete 🎉
          </div>
          <div style={{ color: 'var(--muted2)', fontSize: '14px' }}>
            Complete feedback based on your responses is below.
          </div>
        </div>

        <div className="score-stage">
          <div className="score-wid">
            <svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="sg2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c6fff" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="11" />
              <circle
                cx="75"
                cy="75"
                r="62"
                fill="none"
                stroke="url(#sg2)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="390"
                strokeDashoffset={390 - scorePercentage}
              />
            </svg>
            <div className="score-ctr">
              <div className="score-big">{result.overallScore}</div>
              <div className="score-lbl">Overall</div>
            </div>
          </div>
        </div>

        <div className="m-grid">
          {result.metrics.map((metric: any, idx: number) => (
            <div key={idx} className="m-card">
              <div className="m-lbl">{metric.name}</div>
              <div className="m-val" style={{ color: metric.color }}>
                {metric.score}
              </div>
              <div className="m-trk">
                <div className="m-fill" style={{ width: `${metric.score}%`, background: metric.color }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="fb-sec">
          <div className="fb-sec-title">✅ Strengths</div>
          {result.strengths.length > 0 ? (
            result.strengths.map((strength: string, idx: number) => (
              <div key={idx} className="fb-item">
                <span className="pill g">✓</span>
                {strength}
              </div>
            ))
          ) : (
            <div className="fb-item">Great start — keep working through the suggestions below.</div>
          )}
        </div>

        <div className="fb-sec">
          <div className="fb-sec-title">🎯 Improvements</div>
          {result.improvements.map((improvement: string, idx: number) => (
            <div key={idx} className="fb-item">
              <span className="pill a">→</span>
              {improvement}
            </div>
          ))}
        </div>

        <div className="fb-sec">
          <div className="fb-sec-title">💡 Recommendations</div>
          {result.recommendations.map((rec: string, idx: number) => (
            <div key={idx} className="fb-item">
              <span className="pill b">💡</span>
              {rec}
            </div>
          ))}
        </div>

        <div className="fb-sec">
          <div className="fb-sec-title">📋 Question Review</div>
          {result.answers.map((answer: any, idx: number) => (
            <div key={idx} className="fb-item">
              <span className="pill p">Q{idx + 1} · {answer.score}/100</span>
              <strong>{answer.question}</strong>
              <p style={{ margin: '10px 0 0', color: 'var(--muted2)', fontSize: '13px' }}>
                <strong>Your answer:</strong> {answer.userAnswer}
              </p>
              <p style={{ margin: '6px 0 0', color: 'var(--muted2)', fontSize: '13px' }}>
                <strong>Suggested answer:</strong> {answer.suggestedAnswer}
              </p>
              <p style={{ margin: '10px 0 0', color: 'var(--muted2)', fontSize: '13px' }}>
                {answer.comment}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '40px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link href="/dashboard">
            <button className="btn">← Back to Dashboard</button>
          </Link>
          <Link href="/interview">
            <button className="btn primary">Try Another Interview</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
