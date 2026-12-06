import { useState } from 'react';
import {
  ControlBar,
  DisconnectButton,
  GridLayout,
  LiveKitRoom,
  ParticipantTile,
  RoomAudioRenderer,
  useTracks,
} from '@livekit/components-react';
import { Track } from 'livekit-client';

const roomOptions = { publishDefaults: { stopMicTrackOnMute: true } };

function ParticipantGrid() {
  // The room supplies camera and screen-share tracks. Camera placeholders keep
  // participants visible when their camera is off. ParticipantTile uses VideoTrack.
  const tracks = useTracks([
    { source: Track.Source.Camera, withPlaceholder: true },
    { source: Track.Source.ScreenShare, withPlaceholder: false },
  ]);

  return <GridLayout tracks={tracks}><ParticipantTile /></GridLayout>;
}

export function Meeting({ session, onDisconnected, onConnectionError }) {
  const [deviceError, setDeviceError] = useState('');
  const showDeviceError = () => setDeviceError('Could not access a media device. Check your browser permissions.');

  // LiveKitRoom takes credentials from App and connects directly to the SFU.
  // Its children share that connection, and App clears the token on disconnect.
  return (
    <LiveKitRoom
      serverUrl={session.serverUrl}
      token={session.token}
      connect
      audio
      video
      options={roomOptions}
      onDisconnected={onDisconnected}
      onError={onConnectionError}
      onMediaDeviceFailure={showDeviceError}
      data-lk-theme="default"
    >
      <main className="meeting">
        <header><h1>{session.roomName}</h1></header>
        <section className="participant-grid" aria-label="Participants"><ParticipantGrid /></section>
        <RoomAudioRenderer />
        {deviceError && <p className="meeting-error" role="alert">{deviceError}</p>}
        <div className="meeting-controls">
          {/* These controls toggle local media on the shared room connection. */}
          <ControlBar
            variation="minimal"
            saveUserChoices={false}
            controls={{ microphone: true, camera: true, screenShare: true, chat: false, leave: false, settings: false }}
            onDeviceError={showDeviceError}
          />
          <DisconnectButton>Leave meeting</DisconnectButton>
        </div>
      </main>
    </LiveKitRoom>
  );
}
