import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Server-side Gemini API endpoint
  app.post('/api/ai/generate', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'GEMINI_API_KEY environment variable is missing on the server.',
        });
        return;
      }

      const { prompt, systemInstruction, mode } = req.body;

      if (!prompt || typeof prompt !== 'string') {
        res.status(400).json({ error: 'Valid prompt is required.' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const defaultSystemInstruction =
        '당신은 한국의 친절하고 유능한 초·중·고등학교 교사 전용 AI 교무 도우미입니다. ' +
        '선생님의 요청(학부모 안내문, 학생 상담 기록 요약, 생활기록부 행동특성 및 종합의견 작성, 수업 자료 및 퀴즈 구상 등)에 맞춰 ' +
        '가장 정중하고 교육적이며 정확한 한국어로 명확하고 가독성 높게 답변해 주세요.';

      const finalSystemInstruction = systemInstruction || defaultSystemInstruction;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: finalSystemInstruction,
          temperature: mode === 'report' ? 0.3 : 0.7,
        },
      });

      const text = response.text || '응답을 생성하지 못했습니다.';
      res.json({ text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({
        error: error.message || 'Gemini API 호출 중 오류가 발생했습니다.',
      });
    }
  });

  // Vite middleware in development vs static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EduPlanner server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
