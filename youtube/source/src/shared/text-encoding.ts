// The proxy apps' JavaScriptCore has no TextEncoder/TextDecoder, which protobuf-ts needs for
// string fields. This is a minimal UTF-8 implementation; the upstream bundle uses a third-party polyfill.

const REPLACEMENT_CHAR = 0xfffd;

class Utf8Encoder {
  readonly encoding = "utf-8";

  encode(input = ""): Uint8Array {
    const bytes: number[] = [];
    for (const char of input) {
      let codePoint = char.codePointAt(0)!;
      // Lone surrogate halves cannot be encoded.
      if (codePoint >= 0xd800 && codePoint <= 0xdfff) codePoint = REPLACEMENT_CHAR;

      if (codePoint < 0x80) {
        bytes.push(codePoint);
      } else if (codePoint < 0x800) {
        bytes.push(0xc0 | (codePoint >> 6), 0x80 | (codePoint & 0x3f));
      } else if (codePoint < 0x10000) {
        bytes.push(0xe0 | (codePoint >> 12), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
      } else {
        bytes.push(
          0xf0 | (codePoint >> 18),
          0x80 | ((codePoint >> 12) & 0x3f),
          0x80 | ((codePoint >> 6) & 0x3f),
          0x80 | (codePoint & 0x3f),
        );
      }
    }
    return new Uint8Array(bytes);
  }
}

class Utf8Decoder {
  readonly encoding = "utf-8";

  decode(input: ArrayBuffer | ArrayBufferView = new Uint8Array()): string {
    const bytes = ArrayBuffer.isView(input)
      ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
      : new Uint8Array(input);

    const codePoints: number[] = [];
    let index = 0;
    while (index < bytes.length) {
      const lead = bytes[index];
      const length = lead < 0x80 ? 1 : lead >> 5 === 0b110 ? 2 : lead >> 4 === 0b1110 ? 3 : lead >> 3 === 0b11110 ? 4 : 0;
      if (length === 0 || index + length > bytes.length) {
        codePoints.push(REPLACEMENT_CHAR);
        index++;
        continue;
      }

      let codePoint = length === 1 ? lead : lead & (0xff >> (length + 1));
      let valid = true;
      for (let offset = 1; offset < length; offset++) {
        const next = bytes[index + offset];
        if (next >> 6 !== 0b10) valid = false;
        codePoint = (codePoint << 6) | (next & 0x3f);
      }
      codePoints.push(valid ? codePoint : REPLACEMENT_CHAR);
      index += valid ? length : 1;
    }

    let result = "";
    for (let start = 0; start < codePoints.length; start += 4096) {
      result += String.fromCodePoint(...codePoints.slice(start, start + 4096));
    }
    return result;
  }
}

const scope = globalThis as any;
scope.TextEncoder ??= Utf8Encoder;
scope.TextDecoder ??= Utf8Decoder;
