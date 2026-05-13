import process from 'node:process';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const buildPrompt = (payload) => `
You are a premium AI content strategist.

Create a JSON response with these keys only:
- content
- hashtags
- cta
- imagePrompt

Requirements:
- Topic: ${payload.topic}
- Niche: ${payload.niche}
- Language: ${payload.language}
- Tone: ${payload.tone}
- Platform: ${payload.platform}
- Writing style: ${payload.style}
- Continue context: ${payload.previousContent || 'No previous content'}
- If an inspiration image is present, use it as visual context without mentioning the raw file.

Rules:
- Make the content strong and platform-appropriate.
- Add compelling hashtags.
- Add a short CTA.
- Create a cinematic AI image prompt matching the message and niche.
- Return valid JSON only.
`;

async function callGroq(apiKey, prompt) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a premium AI content strategist and formatter. Generate polished content and return strict JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error('Groq request failed.');
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Groq returned an empty response.');
  return JSON.parse(text);
}

async function callGemini(apiKey, prompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    throw new Error('Gemini request failed.');
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned an empty response.');
  return JSON.parse(text);
}

app.post('/api/generate', async (req, res) => {
  const payload = req.body;
  if (!GROQ_API_KEY && !GEMINI_API_KEY) {
    return res.status(500).json({
      message: 'Server API key is missing. Add GROQ_API_KEY or GEMINI_API_KEY to .env.',
    });
  }

  try {
    const prompt = buildPrompt(payload);
    let polished;
    let provider;

    if (GROQ_API_KEY) {
      try {
        polished = await callGroq(GROQ_API_KEY, prompt);
        provider = 'groq';
      } catch (error) {
        if (!GEMINI_API_KEY) throw error;
      }
    }

    if (!polished && GEMINI_API_KEY) {
      polished = await callGemini(GEMINI_API_KEY, prompt);
      provider = 'gemini';
    }

    return res.json({
      ...polished,
      platform: payload.platform,
      provider,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to generate content.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
