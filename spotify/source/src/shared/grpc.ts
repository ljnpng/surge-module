// gRPC length-prefixed message framing: 1 byte compressed flag, 4 bytes big-endian length, then the message.
// Spotify labels some plain protobuf bodies application/grpc too, so an unframed body is accepted as is.

const FRAME_HEADER_LENGTH = 5;
const UNCOMPRESSED = 0;

export interface GrpcBody {
  message: Uint8Array;
  framed: boolean;
}

/** Returns undefined for a compressed frame, which the scripts cannot decode. */
export function unwrapGrpcBody(body: Uint8Array): GrpcBody | undefined {
  if (body.length < FRAME_HEADER_LENGTH || body[0] > 1) return { message: body, framed: false };

  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  const messageLength = view.getUint32(1);
  // A protobuf message cannot start with 0x00 or 0x01 (field number 0), so a mismatch means a malformed frame.
  if (messageLength !== body.length - FRAME_HEADER_LENGTH) return undefined;
  if (body[0] !== UNCOMPRESSED) return undefined;
  return { message: body.subarray(FRAME_HEADER_LENGTH), framed: true };
}

export function wrapGrpcBody(message: Uint8Array, framed: boolean): Uint8Array {
  if (!framed) return message;

  const body = new Uint8Array(FRAME_HEADER_LENGTH + message.length);
  new DataView(body.buffer).setUint32(1, message.length);
  body[0] = UNCOMPRESSED;
  body.set(message, FRAME_HEADER_LENGTH);
  return body;
}
