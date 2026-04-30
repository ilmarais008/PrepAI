import { NextResponse } from 'next/server';

const CLAUDE_ENDPOINT = 'https://api.anthropic.com/v1/complete';
const CLAUDE_MODEL = 'claude-3.5';

async function callClaude(prompt: string) {
  const response = await fetch(CLAUDE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.ANTHROPIC_API_KEY}`,
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      prompt,
      max_tokens_to_sample: 500,
      temperature: 0.35,
      top_p: 1,
      stop_sequences: ['\n\nHuman:'],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Claude API request failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  return data?.completion ?? '';
}

function extractJson(text: string) {
  const match = text.match(/{[\s\S]*}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const type = body.type || 'question';

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'Missing Anthropic API key. Set ANTHROPIC_API_KEY in .env.local.' },
      { status: 500 }
    );
  }

  try {
    if (type === 'question') {
      const prompt = `Human: Generate one strong behavioral interview question for a software engineering candidate. Keep the question concise and compelling. Assistant:`;
      const completion = await callClaude(prompt);
      return NextResponse.json({ question: completion.trim() });
    }

    if (type === 'feedback') {
      const question = body.question ?? '';
      const answer = body.answer ?? '';

      if (!question || !answer) {
        return NextResponse.json(
          { error: 'Missing question or answer for feedback request.' },
          { status: 400 }
        );
      }

      const prompt = `Human: You are a technical interview coach. Evaluate the following answer to this interview question.\n\nQuestion: ${question}\nAnswer: ${answer}\n\nProvide a score from 0 to 100 and an array of three improvement suggestions. Return valid JSON only with keys \"score\" and \"feedback\". Assistant:`;
      const completion = await callClaude(prompt);
      const parsed = extractJson(completion);

      if (!parsed || typeof parsed.score !== 'number' || !Array.isArray(parsed.feedback)) {
        return NextResponse.json(
          { error: 'Unable to parse response from Claude.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ score: parsed.score, feedback: parsed.feedback });
    }

    return NextResponse.json({ error: 'Invalid request type.' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'AI service error.' }, { status: 500 });
  }
}
