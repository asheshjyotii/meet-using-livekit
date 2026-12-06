# Meet with LiveKit

A small WebRTC practice project using React, a Node token endpoint, and a managed LiveKit SFU.

## Run locally

Use Node.js 22.12+ (on Node 22) or Node.js 24+. npm installs React, Vite, Express, and the LiveKit client, server, and React packages.

1. Run `npm install` from the project root.
2. Put `LIVEKIT_URL` (the `wss://` project URL), `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` in the root `.env` file.
3. Run `npm run server` in one terminal and `npm run dev` in another. Open the localhost URL printed by Vite and grant camera and microphone access.
4. To try a call, open the same localhost URL in another tab and enter the same room name with a different participant name. Use headphones or mute one tab to avoid feedback.

## Follow a join through the code

1. `client/components/JoinForm.jsx` reads the participant and room names. `client/api/token.js` posts them to `/api/token` through Vite's dev proxy.
2. `server/index.js` validates the inputs. `server/livekit.js` uses the participant name as the LiveKit identity and signs a JWT that allows joining and publishing in the requested room. Use distinct names in the same room because LiveKit permits one connection per identity.
3. `client/App.jsx` keeps the token and server URL in React state. `LiveKitRoom` uses them to connect directly to LiveKit Cloud, which verifies the JWT. The Node endpoint only signs tokens. WebRTC media flows between the browsers and the SFU.
4. `client/components/Meeting.jsx` renders subscribed video in participant tiles and plays remote audio through `RoomAudioRenderer`. LiveKit's controls toggle the microphone, camera, and screen share.
5. The leave button disconnects from LiveKit. React discards the token and returns to the join form. Refreshing also discards the token. LiveKit is configured to close the room five seconds after the last participant leaves, or five seconds after creation if nobody joins. These settings are applied when the room is created.

[LiveKit WebRTC transport docs](https://docs.livekit.io/transport/)
