import { AccessToken, RoomConfiguration } from 'livekit-server-sdk';

export function signRoomToken({ apiKey, apiSecret, identity, room }) {
  // The endpoint supplies the form values and the server's LiveKit credentials.
  const token = new AccessToken(apiKey, apiSecret, { identity, name: identity, ttl: '10m' });
  token.addGrant({ roomJoin: true, room, canPublish: true, canSubscribe: true, canPublishData: false });

  // LiveKit reads this when it creates the room. Both timeout values are in seconds.
  token.roomConfig = new RoomConfiguration({ name: room, emptyTimeout: 5, departureTimeout: 5 });

  // Return the signed JWT to the endpoint. LiveKit verifies it on connection.
  return token.toJwt();
}
