import { useState } from 'react';
import { requestRoomToken } from './api/token.js';
import { JoinForm } from './components/JoinForm.jsx';
import { Meeting } from './components/Meeting.jsx';

export function App() {
  // The API response lives only in React state and disappears on refresh.
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');
  const [joining, setJoining] = useState(false);

  async function join(name, roomName) {
    setJoining(true);
    setError('');
    try {
      setSession(await requestRoomToken(name, roomName));
    } catch (error) {
      setError(error.message);
    } finally {
      setJoining(false);
    }
  }

  if (session) {
    return (
      <Meeting
        session={session}
        onDisconnected={() => setSession(null)}
        onConnectionError={() => {
          setSession(null);
          setError('Could not connect to the meeting. Try joining again.');
        }}
      />
    );
  }

  return <JoinForm onJoin={join} joining={joining} error={error} />;
}
