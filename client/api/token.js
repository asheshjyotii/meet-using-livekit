export async function requestRoomToken(name, roomName) {
  const apiUrl = import.meta.env.VITE_TOKEN_API_URL;
  // Use the Render origin when configured, or let Vite proxy the local request.
  const tokenUrl = apiUrl ? new URL('/api/token', apiUrl) : '/api/token';
  // Send the form inputs to our API. It returns the credentials LiveKitRoom needs.
  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, roomName }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.token || !data?.serverUrl) {
    throw new Error(data?.error ?? 'Could not get a meeting token. Check that the API is running.');
  }

  return { ...data, roomName };
}
