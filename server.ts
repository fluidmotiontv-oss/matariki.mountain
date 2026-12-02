import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.post('/api/star-wisdom', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error: 'Gemini API key is not configured. Please check the Settings > Secrets panel.',
    });
    return;
  }

  const location = typeof req.body?.location === 'string' ? req.body.location.trim().slice(0, 120) : 'Aotearoa New Zealand';
  const question = typeof req.body?.question === 'string' ? req.body.question.trim().slice(0, 800) : '';
  const focusArea = typeof req.body?.focusArea === 'string' ? req.body.focusArea.trim().slice(0, 80) : 'General Kōkorangi';

  if (!question) {
    res.status(400).json({ error: 'Please enter a question or stargazing request.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Region: ${location}\nFocus Domain: ${focusArea}\nQuestion: ${question}`,
      config: {
        systemInstruction:
          'You are a knowledgeable, culturally respectful guide to Māori astronomy (Kōkorangi), Matariki, Maramataka biodynamics, celestial harmonic alignments, and Māori history and pūrākau in Aotearoa New Zealand. Give accurate astronomical guidance (azimuth, season, Southern Hemisphere orientation) alongside respectful traditional ecological and cultural context. Keep responses clear, well-structured, and concise.',
      },
    });

    res.json({ text: response.text ?? 'No insight returned.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach the Gemini API.';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`matariki.Mountain server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
