export async function requestRoomToken(name, roomName) {
  // Send the form inputs to our API. It returns the credentials LiveKitRoom needs.
  const response = await fetch(import.meta.env.VITE_TOKEN_API_URL || '/api/token', {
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
