import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export interface EvaluationResult {
  score: number;
  comment: string;
}

export async function evaluateAnswerWithClaude(
  question: string,
  userAnswer: string,
  suggestedAnswer: string
): Promise<EvaluationResult> {
  if (!userAnswer.trim()) {
    return { score: 42, comment: 'No response captured. Try typing your answer or speak more clearly into the microphone.' };
  }

  try {
    const prompt = `
You are an expert technical interviewer evaluating a candidate's response to an interview question.

Question: ${question}

Suggested Answer: ${suggestedAnswer}

Candidate's Answer: ${userAnswer}

Please evaluate the candidate's answer on a scale of 0-100, where:
- 0-40: Poor - missing key concepts, incorrect information, or no relevant content
- 41-60: Below average - some relevant points but major gaps or inaccuracies
- 61-75: Average - covers basic concepts but lacks depth or examples
- 76-85: Good - solid understanding with some depth and examples
- 86-95: Very good - comprehensive with good examples and reasoning
- 96-100: Excellent - outstanding depth, examples, and insight

Provide a score (just the number) and a brief constructive feedback comment (2-3 sentences max).

Format your response as:
Score: [number]
Comment: [your feedback]
`;

    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 200,
      temperature: 0.3,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    if (content.type === 'text') {
      const text = content.text;
      const scoreMatch = text.match(/Score:\s*(\d+)/i);
      const commentMatch = text.match(/Comment:\s*(.+)/i);

      const score = scoreMatch ? parseInt(scoreMatch[1], 10) : 70;
      const comment = commentMatch ? commentMatch[1].trim() : 'Evaluation completed.';

      return { score: Math.max(0, Math.min(100, score)), comment };
    }

    return { score: 70, comment: 'Evaluation completed using AI analysis.' };
  } catch (error) {
    console.error('Claude evaluation error:', error);
    // Fallback to simple evaluation
    return {
      score: userAnswer.length > 100 ? 75 : userAnswer.length > 50 ? 60 : 45,
      comment: 'AI evaluation unavailable. Basic scoring applied.',
    };
  }
}