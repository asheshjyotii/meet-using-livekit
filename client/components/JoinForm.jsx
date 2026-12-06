export function JoinForm({ onJoin, joining, error }) {
  function handleSubmit(event) {
    event.preventDefault();
    // Read the two inputs and pass them to App, which requests the room token.
    const form = new FormData(event.currentTarget);
    onJoin(form.get('name').trim(), form.get('roomName').trim());
  }

  return (
    <main className="join-page">
      <form className="join-form" autoComplete="off" onSubmit={handleSubmit}>
        <h1>Join a meeting</h1>
        <label>
          Your name
          <input name="name" required />
        </label>
        <label>
          Room name
          <input name="roomName" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" disabled={joining}>{joining ? 'Joining…' : 'Join meeting'}</button>
      </form>
    </main>
  );
}
