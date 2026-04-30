'use client';

import { useState, useEffect, useRef } from 'react';
import { auth, saveInterviewResult } from '../lib/firebase';
import { useRouter } from 'next/navigation';

const QUESTIONS = [
  {
    id: 1,
    question: 'Describe the most complex system you have built and the key architectural decisions you made.',
    topic: 'Architecture',
    difficulty: 'hard',
  },
  {
    id: 2,
    question: 'How do you debug a critical production issue? Walk through your exact process.',
    topic: 'Problem Solving',
    difficulty: 'medium',
  },
  {
    id: 3,
    question: 'Explain horizontal vs vertical scaling. When would you choose each?',
    topic: 'Scalability',
    difficulty: 'medium',
  },
  {
    id: 4,
    question: 'Tell me about a major technical decision you made with incomplete information.',
    topic: 'Decision Making',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'How would you design a real-time notification system for 10 million users?',
    topic: 'System Design',
    difficulty: 'hard',
  },
];

const SUGGESTED_ANSWERS = [
  'Talk about the architecture, tradeoffs, patterns, and how you solved scale or reliability challenges. Mention tools, components, and why you chose them.',
  'Explain your monitoring, debugging process, root-cause analysis, rollback plan, and communication with stakeholders.',
  'Describe when vertical scaling is enough, when horizontal is needed, and contrast cost, fault tolerance, and state management.',
  'Share a decision, why you had incomplete information, how you de-risked it, and what you learned from the outcome.',
  'Outline a service design with async processing, partitioning, retry logic, and how you would keep latency low for millions of users.',
];

const STORAGE_KEY = 'prepai-latest-interview';

function evaluateResponse(answer: string, question: string, suggestedAnswer: string): { score: number; comment: string } {
  const normalized = answer.toLowerCase().trim();
  const questionLower = question.toLowerCase();
  const suggestedLower = suggestedAnswer.toLowerCase();

  if (!normalized) {
    return { score: 42, comment: 'No response captured. Try typing your answer or speak more clearly into the microphone.' };
  }

  if (normalized.includes("don't know") || normalized.includes('dont know') || normalized.includes('no idea') || normalized.includes('not sure') || normalized.length < 10) {
    return { score: 45, comment: 'Try to provide an idea or a start, even if the answer is not perfect. Look at the suggested answer for guidance.' };
  }

  let score = 50; // Base score
  let comment = '';

  // Length-based scoring
  if (normalized.length < 50) {
    score += 10;
    comment += 'Short answer. ';
  } else if (normalized.length < 150) {
    score += 25;
    comment += 'Good length. ';
  } else {
    score += 35;
    comment += 'Detailed response. ';
  }

  // Content analysis - check for key terms from suggested answer
  const keyTerms = suggestedLower.split(' ').filter(word => word.length > 3);
  let matchedTerms = 0;
  keyTerms.forEach(term => {
    if (normalized.includes(term)) matchedTerms++;
  });

  const matchRatio = matchedTerms / Math.max(keyTerms.length, 1);
  if (matchRatio > 0.6) {
    score += 15;
    comment += 'Covers key concepts well. ';
  } else if (matchRatio > 0.3) {
    score += 8;
    comment += 'Touches on some important points. ';
  } else {
    comment += 'Could address more key concepts from the suggested answer. ';
  }

  // Check for technical depth
  const technicalIndicators = ['architecture', 'design', 'system', 'process', 'decision', 'trade-off', 'scale', 'performance', 'reliability', 'example', 'because', 'therefore'];
  let techCount = 0;
  technicalIndicators.forEach(term => {
    if (normalized.includes(term)) techCount++;
  });

  if (techCount > 3) {
    score += 10;
    comment += 'Shows good technical depth. ';
  } else if (techCount > 1) {
    score += 5;
    comment += 'Some technical insight shown. ';
  }

  // Final score clamping
  score = Math.max(40, Math.min(95, score));

  // Generate specific feedback based on question type
  if (questionLower.includes('architecture') || questionLower.includes('system')) {
    if (score < 65) {
      comment += 'Consider discussing components, trade-offs, and why you chose specific technologies.';
    } else {
      comment += 'Good architectural thinking!';
    }
  } else if (questionLower.includes('debug') || questionLower.includes('problem')) {
    if (score < 65) {
      comment += 'Try outlining a systematic approach: identify, isolate, fix, and prevent.';
    } else {
      comment += 'Clear problem-solving methodology.';
    }
  } else if (questionLower.includes('scale') || questionLower.includes('horizontal')) {
    if (score < 65) {
      comment += 'Address cost, complexity, state management, and when to choose each approach.';
    } else {
      comment += 'Good understanding of scaling concepts.';
    }
  }

  return { score, comment: comment.trim() };
}

export default function Interview() {
  const [user, setUser] = useState<any>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [time, setTime] = useState(0);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isAiMuted, setIsAiMuted] = useState(false);
  const [transcript, setTranscript] = useState<Array<{ who: string; text: string }>>([]);
  const [isListening, setIsListening] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const [submittedAnswers, setSubmittedAnswers] = useState<Array<any>>([]);
  const [currentFeedback, setCurrentFeedback] = useState<{ score: number; comment: string } | null>(null);
  const [questionSubmitted, setQuestionSubmitted] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef(window.speechSynthesis);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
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
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          }
        }
        if (finalTranscript) {
          const trimmed = finalTranscript.trim();
          setCurrentResponse((prev) => `${prev} ${trimmed}`.trim());
          setTranscript((prev) => [...prev, { who: 'User', text: trimmed }]);
        }
      };
    }
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (user) {
      startQuestion(currentQIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, currentQIndex]);

  const addMessage = (who: string, text: string) => {
    setTranscript((prev) => [...prev, { who, text }]);
  };

  const speakText = (text: string) => {
    if (isAiMuted || !synthesisRef.current) return;

    synthesisRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    synthesisRef.current.speak(utterance);
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Speech recognition error:', e);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const toggleMic = () => {
    setIsMicOn(!isMicOn);
    if (!isMicOn) {
      startListening();
    } else {
      stopListening();
    }
  };

  const startQuestion = (index: number) => {
    const question = QUESTIONS[index];
    const prompt =
      index === 0
        ? `Hello! Welcome to your technical interview. Let's get started. ${question.question}`
        : `Question ${index + 1}: ${question.question}`;

    addMessage('AI', prompt);
    speakText(prompt);
    setCurrentResponse('');
    setCurrentFeedback(null);
    setQuestionSubmitted(false);

    if (isMicOn) {
      setTimeout(() => {
        startListening();
      }, 500);
    }
  };

  const submitAnswer = () => {
    if (questionSubmitted || isEvaluating) {
      return;
    }

    setIsEvaluating(true);
    const answer = currentResponse.trim() || 'No answer recorded';
    const question = QUESTIONS[currentQIndex];

    // Simulate evaluation delay for UX
    setTimeout(() => {
      const feedback = evaluateResponse(answer, question.question, SUGGESTED_ANSWERS[currentQIndex]);

      setSubmittedAnswers((prev) => [
        ...prev,
        {
          questionId: question.id,
          question: question.question,
          userAnswer: answer,
          suggestedAnswer: SUGGESTED_ANSWERS[currentQIndex],
          score: feedback.score,
          comment: feedback.comment,
        },
      ]);

      setCurrentFeedback(feedback);
      setQuestionSubmitted(true);
      stopListening();

      if (answer !== 'No answer recorded') {
        addMessage('User', answer);
      }
      setIsEvaluating(false);
    }, 1000); // 1 second delay to show evaluation
  };

  const proceedToNext = () => {
    if (!questionSubmitted) {
      submitAnswer();
      return;
    }

    if (currentQIndex + 1 < QUESTIONS.length) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      finishInterview();
    }
  };

  const finishInterview = () => {
    stopListening();
    synthesisRef.current?.cancel();
    if (timerRef.current) clearInterval(timerRef.current);

    let finalAnswers = submittedAnswers;

    if (!questionSubmitted && currentResponse.trim()) {
      const feedback = evaluateResponse(
        currentResponse.trim(),
        QUESTIONS[currentQIndex].question,
        SUGGESTED_ANSWERS[currentQIndex]
      );
      finalAnswers = [
        ...submittedAnswers,
        {
          questionId: QUESTIONS[currentQIndex].id,
          question: QUESTIONS[currentQIndex].question,
          userAnswer: currentResponse.trim(),
          suggestedAnswer: SUGGESTED_ANSWERS[currentQIndex],
          score: feedback.score,
          comment: feedback.comment,
        },
      ];
    }

    const overallScore = Math.round(
      finalAnswers.reduce((sum, item) => sum + item.score, 0) / finalAnswers.length
    );

    const result = {
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      duration: formatTime(time),
      overallScore,
      answers: finalAnswers,
      metrics: [
        { name: 'Technical', score: Math.max(45, Math.min(95, overallScore + 4)), color: '#7c6fff' },
        { name: 'Communication', score: Math.max(42, Math.min(95, overallScore + 6)), color: '#22d3ee' },
        { name: 'Problem Solving', score: Math.max(40, Math.min(95, overallScore)), color: '#34d399' },
        { name: 'Confidence', score: Math.max(40, Math.min(95, overallScore - 5)), color: '#fbbf24' },
      ],
      strengths: finalAnswers
        .filter((item) => item.score >= 75)
        .map((item) => `Strong answer for: ${item.question}`),
      improvements: finalAnswers
        .filter((item) => item.score < 75)
        .map((item) => item.comment),
      recommendations: [
        'Review the suggested answers after each question.',
        'Try the microphone test before starting the next interview.',
        'Speak clearly or type your answer if speech recognition does not capture you.',
      ],
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    saveInterviewResult(result);
    router.push('/report');
  };

  const handleResponseChange = (value: string) => {
    setCurrentResponse(value);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((currentQIndex + 1) / QUESTIONS.length) * 100;
  const currentQuestion = QUESTIONS[currentQIndex];

  return (
    <div className="screen active">
      <nav>
        <div className="logo">
          PrepAI<span className="logo-dot"></span>
        </div>
        <div className="nav-r">
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--v2)',
              marginRight: '6px',
            }}
          >
            {formatTime(time)}
          </span>
          <button className="btn sm danger" onClick={finishInterview}>
            End
          </button>
        </div>
      </nav>

      <div className="interview-layout">
        <div className="int-main">
          <div className="voice-stage">
            <div className="bg-rings">
              <div className="bringg" style={{ width: '280px', height: '280px' }}></div>
              <div className="bringg" style={{ width: '200px', height: '200px', animationDelay: '1.2s' }}></div>
            </div>

            <div className="ai-av" id="aiAv">
              <div className="pr-wrap">
                <div className="pr"></div>
                <div className="pr"></div>
                <div className="pr"></div>
              </div>
              <div className="ai-av-in">AI</div>
            </div>

            <div>
              <div className="vname">PrepAI Interviewer</div>
              <div className="vstate">{isListening ? 'Listening...' : 'Ready'}</div>
            </div>

            <div className="spectrum" id="spectrum">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bar"></div>
              ))}
            </div>
          </div>

          <div>
            <div className="tp-panel">
              <div className="tp-hd">
                <span className="rec-dot"></span>Live Transcript
              </div>
              <div className="tp-body">
                {transcript.length === 0 ? (
                  <div className="tp-empty">Interview begins shortly...</div>
                ) : (
                  transcript.map((msg, idx) => (
                    <div key={idx} className="msg">
                      <div className={`msg-who ${msg.who === 'AI' ? 'ai' : 'usr'}`}>
                        {msg.who === 'AI' ? '🤖 PrepAI' : '👤 You'}
                      </div>
                      <div className={`msg-bub ${msg.who === 'AI' ? '' : 'usr'}`}>{msg.text}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="q-card" style={{ marginTop: '20px' }}>
            <div className="q-badge">Suggested Answer</div>
            <div className="q-txt">{SUGGESTED_ANSWERS[currentQIndex]}</div>
          </div>

          <div className="tp-panel" style={{ marginTop: '20px' }}>
            <div className="tp-hd">Your Answer</div>
            <div className="tp-body">
              <textarea
                value={currentResponse}
                onChange={(e) => handleResponseChange(e.target.value)}
                placeholder="Speak and your answer will appear here, or type it manually..."
                style={{ width: '100%', minHeight: '120px', border: 'none', background: 'transparent', color: 'var(--text)', resize: 'vertical' }}
              />
            </div>
          </div>

          {currentFeedback && (
            <div className="tp-panel" style={{ marginTop: '20px' }}>
              <div className="tp-hd">Evaluation</div>
              <div className="tp-body">
                <div className="msg">
                  <div className="msg-who ai">Score</div>
                  <div className="msg-bub">{currentFeedback.score} / 100</div>
                </div>
                <div className="msg" style={{ marginTop: '10px' }}>
                  <div className="msg-who ai">Feedback</div>
                  <div className="msg-bub">{currentFeedback.comment}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="int-side">
          <div>
            <div className="side-lbl">Timer</div>
            <div className="chrono">
              <div className="chrono-t">{formatTime(time)}</div>
            </div>
          </div>

          <div>
            <div className="side-lbl">Current Question</div>
            <div className="q-card">
              <div className="q-badge">
                Q{currentQIndex + 1} · {currentQuestion.topic}
              </div>
              <div className="q-txt">{currentQuestion.question}</div>
            </div>
          </div>

          <div>
            <div className="side-lbl">Session Info</div>
            <div className="info-tbl">
              <div className="info-r">
                <span className="info-k">Role</span>
                <span className="info-v">Technical</span>
              </div>
              <div className="info-r">
                <span className="info-k">Type</span>
                <span className="info-v">Interview</span>
              </div>
              <div className="info-r">
                <span className="info-k">Level</span>
                <span className="info-v">Mid</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button className="btn primary" style={{ width: '100%' }} onClick={submitAnswer} disabled={isEvaluating}>
              {isEvaluating ? 'Evaluating...' : questionSubmitted ? 'Answer Saved' : 'Submit Answer'}
            </button>
            <button className="btn" style={{ width: '100%' }} onClick={proceedToNext} disabled={isEvaluating}>
              {questionSubmitted ? 'Next Question' : 'Save & Continue'}
            </button>
          </div>
        </div>

        <div className="ctrl-row">
          <div className={`ctrl ${isMicOn ? 'on' : ''}`} onClick={toggleMic} title="Mic">
            🎙️
          </div>
          <div className={`ctrl ${isAiMuted ? 'on' : ''}`} onClick={() => setIsAiMuted(!isAiMuted)} title="AI Audio">
            {isAiMuted ? '🔇' : '🔊'}
          </div>
          <div className="ctrl end" onClick={finishInterview}>
            ✕
          </div>
        </div>
      </div>
    </div>
  );
}
