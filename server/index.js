import express from 'express';
import { signRoomToken } from './livekit.js';

const { LIVEKIT_URL: serverUrl, LIVEKIT_API_KEY: apiKey, LIVEKIT_API_SECRET: apiSecret } = process.env;

if (!serverUrl || !apiKey || !apiSecret) {
  throw new Error('Set LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET in .env.');
}

const app = express();

// A browser on Vercel asks permission before posting JSON to Render.
const frontendOrigin = process.env.FRONTEND_ORIGIN;
if (frontendOrigin) {
  app.use('/api/token', (request, response, next) => {
    response.vary('Origin');
    if (request.get('Origin') !== frontendOrigin) return next();

    response.set('Access-Control-Allow-Origin', frontendOrigin);
    if (request.method !== 'OPTIONS') return next();

    response.set('Access-Control-Allow-Methods', 'POST');
    response.set('Access-Control-Allow-Headers', 'Content-Type');
    return response.status(204).end();
  });
}

app.use(express.json({ limit: '4kb' }));

// The join form sends these two strings as JSON. Trim them before signing so
// accidental spaces at the ends do not change the participant or room name.
app.post('/api/token', async (request, response) => {
  const { name, roomName } = request.body ?? {};
  const identity = typeof name === 'string' ? name.trim() : '';
  const room = typeof roomName === 'string' ? roomName.trim() : '';

  if (!identity || !room) {
    return response.status(400).json({ error: 'Enter your name and a room name.' });
  }

  try {
    const token = await signRoomToken({ apiKey, apiSecret, identity, room });
    // The browser uses this URL and token to connect directly to LiveKit Cloud.
    response.set('Cache-Control', 'no-store').json({ serverUrl, token });
  } catch {
    response.status(500).json({ error: 'Could not create a meeting token.' });
  }
});

const port = Number(process.env.PORT ?? 3001);
const host = process.env.PORT ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, (error) => {
  if (error) throw error;
  console.log(`Token API listening on ${host}:${port}`);
});
