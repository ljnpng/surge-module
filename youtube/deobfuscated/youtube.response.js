// Build: 2026/7/19 16:16:39 (upstream Maasea/sgmodule). Unminified with wakaru, then identifiers renamed.
(() => {
  // ---- esbuild runtime helpers ----
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (l, e, t) => {
    if (e in l) {
      return __defProp(l, e, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: t,
      });
    }
    return (l[e] = t);
  };
  var __commonJS = (l, e) => () => {
    if (!e) {
      l(
        (e = {
          exports: {},
        }).exports,
        e,
      );
    }
    return e.exports;
  };
  var __copyProps = (l, e, t, n) => {
    if ((e && typeof e === "object") || typeof e === "function") {
      for (let i of __getOwnPropNames(e)) {
        if (!__hasOwnProp.call(l, i) && i !== t) {
          __defProp(l, i, {
            get: () => e[i],
            enumerable: !(n = __getOwnPropDesc(e, i)) || n.enumerable,
          });
        }
      }
    }
    return l;
  };
  var __toESM = (l, e, t) => {
    t = l != null ? __create(__getProtoOf(l)) : {};
    return __copyProps(
      e || !l || !l.__esModule
        ? __defProp(t, "default", {
            value: l,
            enumerable: true,
          })
        : t,
      l,
    );
  };
  var __publicField = (l, e, t) => {
    __defNormalProp(l, typeof e !== "symbol" ? `${e}` : e, t);
    return t;
  };
  // ---- fast-text-encoding polyfill (TextEncoder / TextDecoder) ----
  var require_fast_text_encoding = __commonJS((Nr) => {
    "use strict";

    ((l) => {
      function e() {}
      function t() {}
      const toString = {}.toString;
      const r = toString.call(l.SharedArrayBuffer);
      const c = toString();
      const l_Uint8Array = l.Uint8Array;
      const s = l_Uint8Array || Array;
      let a = l_Uint8Array ? ArrayBuffer : s;
      const u = a.isView || ((I) => I && "length" in I);
      const B = toString.call(a.prototype);
      a = t.prototype;
      const l_TextEncoder = l.TextEncoder;
      const b = new (l_Uint8Array ? Uint16Array : s)(32);
      e.prototype.decode = function (I) {
        if (!u(I)) {
          var $ = toString.call(I);
          if ($ !== B && $ !== r && $ !== c) {
            throw TypeError(
              "Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'",
            );
          }
          I = l_Uint8Array ? new s(I) : I || [];
        }
        let N = ($ = "");
        let U;
        let S;
        let A = 0;
        let J = 0;
        let V;
        let j = 0;
        let M = -1;
        for (let k = 0, C = I.length | 0, de = (C - 32) | 0; k < C; ) {
          for (
            U = k <= de ? 32 : (C - k) | 0;
            j < U;
            k = (k + 1) | 0, j = (j + 1) | 0
          ) {
            S = I[k] & 255;
            switch (S >> 4) {
              case 15:
                V = I[(k = (k + 1) | 0)] & 255;
                if (V >> 6 !== 2 || S > 247) {
                  k = (k - 1) | 0;
                  break;
                }
                A = ((S & 7) << 6) | (V & 63);
                J = 5;
                S = 256;
              case 14:
                V = I[(k = (k + 1) | 0)] & 255;
                A <<= 6;
                A |= ((S & 15) << 6) | (V & 63);
                J = V >> 6 === 2 ? (J + 4) | 0 : 24;
                S = (S + 256) & 768;
              case 13:
              case 12:
                V = I[(k = (k + 1) | 0)] & 255;
                A <<= 6;
                A |= ((S & 31) << 6) | (V & 63);
                J = (J + 7) | 0;
                if (k < C && V >> 6 === 2 && A >> J && A < 1114112) {
                  S = A;
                  A = (A - 65536) | 0;
                  if (A >= 0) {
                    M = ((A >> 10) + 55296) | 0;
                    S = ((A & 1023) + 56320) | 0;
                    if (j < 31) {
                      b[j] = M;
                      j = (j + 1) | 0;
                      M = -1;
                    } else {
                      V = M;
                      M = S;
                      S = V;
                    }
                  }
                } else {
                  S >>= 8;
                  k = (k - S - 1) | 0;
                  S = 65533;
                }
                A = J = 0;
                U = k <= de ? 32 : (C - k) | 0;
              default:
                b[j] = S;
                continue;
              case 11:
              case 10:
              case 9:
              case 8:
            }
            b[j] = 65533;
          }
          N += String.fromCharCode(
            b[0],
            b[1],
            b[2],
            b[3],
            b[4],
            b[5],
            b[6],
            b[7],
            b[8],
            b[9],
            b[10],
            b[11],
            b[12],
            b[13],
            b[14],
            b[15],
            b[16],
            b[17],
            b[18],
            b[19],
            b[20],
            b[21],
            b[22],
            b[23],
            b[24],
            b[25],
            b[26],
            b[27],
            b[28],
            b[29],
            b[30],
            b[31],
          );
          if (j < 32) {
            N = N.slice(0, (j - 32) | 0);
          }
          if (k < C) {
            b[0] = M;
            j = ~M >>> 31;
            M = -1;
            if (N.length < $.length) {
              continue;
            }
          } else {
            if (M !== -1) {
              N += String.fromCharCode(M);
            }
          }
          $ += N;
          N = "";
        }
        return $;
      };
      a.encode = function (I) {
        I = I === undefined ? "" : `${I}`;
        const $ = I.length | 0;
        let N = new s((($ << 1) + 8) | 0);
        let k;
        let C = 0;
        let de = !l_Uint8Array;
        for (k = 0; k < $; k = (k + 1) | 0, C = (C + 1) | 0) {
          let U = I.charCodeAt(k) | 0;
          if (U <= 127) {
            N[C] = U;
          } else {
            if (U <= 2047) {
              N[C] = 192 | (U >> 6);
            } else {
              e: {
                if (U >= 55296) {
                  if (U <= 56319) {
                    var S = I.charCodeAt((k = (k + 1) | 0)) | 0;
                    if (S >= 56320 && S <= 57343) {
                      U = ((U << 10) + S - 56613888) | 0;
                      if (U > 65535) {
                        N[C] = 240 | (U >> 18);
                        N[(C = (C + 1) | 0)] = 128 | ((U >> 12) & 63);
                        N[(C = (C + 1) | 0)] = 128 | ((U >> 6) & 63);
                        N[(C = (C + 1) | 0)] = 128 | (U & 63);
                        continue;
                      }
                      break e;
                    }
                    U = 65533;
                  } else {
                    if (U <= 57343) {
                      U = 65533;
                    }
                  }
                }
                if (!de && k << 1 < C && k << 1 < ((C - 7) | 0)) {
                  de = true;
                  S = new s(3 * $);
                  S.set(N);
                  N = S;
                }
              }
              N[C] = 224 | (U >> 12);
              N[(C = (C + 1) | 0)] = 128 | ((U >> 6) & 63);
            }
            N[(C = (C + 1) | 0)] = 128 | (U & 63);
          }
        }
        if (l_Uint8Array) {
          return N.subarray(0, C);
        }
        return N.slice(0, C);
      };
      if (!l_TextEncoder) {
        l.TextDecoder = e;
        l.TextEncoder = t;
      }
    })(
      `${undefined}` == typeof global
        ? `${undefined}` == typeof globalThis
          ? Nr
          : globalThis
        : global,
    );
  });
  var import_fast_text_encoding = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding2 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding3 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding4 = __toESM(require_fast_text_encoding());
  // ---- @protobuf-ts/runtime ----
  function typeofJsonValue(value) {
    let t = typeof value;
    if (t == "object") {
      if (Array.isArray(value)) {
        return "array";
      }
      if (value === null) {
        return "null";
      }
    }
    return t;
  }
  function isJsonObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  var import_fast_text_encoding5 = __toESM(require_fast_text_encoding());
  var encTable =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(
      "",
    );
  var decTable = [];
  for (let l = 0; l < encTable.length; l++) {
    decTable[encTable[l].charCodeAt(0)] = l;
  }
  decTable["-".charCodeAt(0)] = encTable.indexOf("+");
  decTable["_".charCodeAt(0)] = encTable.indexOf("/");
  function base64decode(base64Str) {
    let es = (base64Str.length * 3) / 4;
    if (base64Str[base64Str.length - 2] == "=") {
      es -= 2;
    } else if (base64Str[base64Str.length - 1] == "=") {
      es -= 1;
    }
    let bytes = new Uint8Array(es);
    let bytePos = 0;
    let groupPos = 0;
    let b;
    let p = 0;
    for (let o = 0; o < base64Str.length; o++) {
      b = decTable[base64Str.charCodeAt(o)];
      if (b === undefined) {
        switch (base64Str[o]) {
          case "=":
            groupPos = 0;
          case `
`:
          case "\r":
          case "	":
          case " ":
            continue;
          default:
            throw Error("invalid base64 string.");
        }
      }
      switch (groupPos) {
        case 0:
          p = b;
          groupPos = 1;
          break;
        case 1:
          bytes[bytePos++] = (p << 2) | ((b & 48) >> 4);
          p = b;
          groupPos = 2;
          break;
        case 2:
          bytes[bytePos++] = ((p & 15) << 4) | ((b & 60) >> 2);
          p = b;
          groupPos = 3;
          break;
        case 3:
          bytes[bytePos++] = ((p & 3) << 6) | b;
          groupPos = 0;
          break;
      }
    }
    if (groupPos == 1) {
      throw Error("invalid base64 string.");
    }
    return bytes.subarray(0, bytePos);
  }
  function base64encode(bytes) {
    let base64 = "";
    let groupPos = 0;
    let b;
    let p = 0;
    for (let r = 0; r < bytes.length; r++) {
      b = bytes[r];
      switch (groupPos) {
        case 0:
          base64 += encTable[b >> 2];
          p = (b & 3) << 4;
          groupPos = 1;
          break;
        case 1:
          base64 += encTable[p | (b >> 4)];
          p = (b & 15) << 2;
          groupPos = 2;
          break;
        case 2:
          base64 += encTable[p | (b >> 6)];
          base64 += encTable[b & 63];
          groupPos = 0;
          break;
      }
    }
    if (groupPos) {
      base64 += encTable[p];
      base64 += "=";
      if (groupPos == 1) {
        base64 += "=";
      }
    }
    return base64;
  }
  var import_fast_text_encoding6 = __toESM(require_fast_text_encoding());
  var UnknownFieldHandler;
  ((l) => {
    l.symbol = Symbol.for("protobuf-ts/unknown");
    l.onRead = (t, n, no, wireType, data) => {
      (e(n) ? n[l.symbol] : (n[l.symbol] = [])).push({
        no,
        wireType,
        data,
      });
    };
    l.onWrite = (t, n, i) => {
      for (let { no, wireType, data } of l.list(n)) {
        i.tag(no, wireType).raw(data);
      }
    };
    l.list = (t, n) => {
      if (e(t)) {
        let i = t[l.symbol];
        if (n) {
          return i.filter((r) => r.no == n);
        }
        return i;
      }
      return [];
    };
    l.last = (t, n) => l.list(t, n).slice(-1)[0];
    let e = (t) => t && Array.isArray(t[l.symbol]);
  })(UnknownFieldHandler || (UnknownFieldHandler = {}));
  var WireType;
  ((l) => {
    l[(l.Varint = 0)] = "Varint";
    l[(l.Bit64 = 1)] = "Bit64";
    l[(l.LengthDelimited = 2)] = "LengthDelimited";
    l[(l.StartGroup = 3)] = "StartGroup";
    l[(l.EndGroup = 4)] = "EndGroup";
    l[(l.Bit32 = 5)] = "Bit32";
  })(WireType || (WireType = {}));
  var import_fast_text_encoding7 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding8 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding9 = __toESM(require_fast_text_encoding());
  function varint64read() {
    let l = 0;
    let e = 0;
    for (let n = 0; n < 28; n += 7) {
      let i = this.buf[this.pos++];
      l |= (i & 127) << n;
      if (!(i & 128)) {
        this.assertBounds();
        return [l, e];
      }
    }
    let t = this.buf[this.pos++];
    l |= (t & 15) << 28;
    e = (t & 112) >> 4;
    if (!(t & 128)) {
      this.assertBounds();
      return [l, e];
    }
    for (let n = 3; n <= 31; n += 7) {
      let i = this.buf[this.pos++];
      e |= (i & 127) << n;
      if (!(i & 128)) {
        this.assertBounds();
        return [l, e];
      }
    }
    throw new Error("invalid varint");
  }
  function varint64write(lo, hi, buf) {
    for (let r = 0; r < 28; r = r + 7) {
      let c = lo >>> r;
      let o = !(!(c >>> 7) && hi == 0);
      let s = (o ? c | 128 : c) & 255;
      buf.push(s);
      if (!o) {
        return;
      }
    }
    let n = ((lo >>> 28) & 15) | ((hi & 7) << 4);
    let i = !!(hi >> 3);
    buf.push((i ? n | 128 : n) & 255);
    if (i) {
      for (let r = 3; r < 31; r = r + 7) {
        let c = hi >>> r;
        let o = !!(c >>> 7);
        let s = (o ? c | 128 : c) & 255;
        buf.push(s);
        if (!o) {
          return;
        }
      }
      buf.push((hi >>> 31) & 1);
    }
  }
  var TWO_PWR_32_DBL = (1 << 16) * (1 << 16);
  function int64fromString(dec) {
    let minus = dec[0] == "-";
    if (minus) {
      dec = dec.slice(1);
    }
    let base = 1000000;
    let lowBits = 0;
    let highBits = 0;
    function add1e6digit(c, o) {
      let s = Number(dec.slice(c, o));
      highBits *= base;
      lowBits = lowBits * base + s;
      if (lowBits >= TWO_PWR_32_DBL) {
        highBits = highBits + ((lowBits / TWO_PWR_32_DBL) | 0);
        lowBits = lowBits % TWO_PWR_32_DBL;
      }
    }
    add1e6digit(-24, -18);
    add1e6digit(-18, -12);
    add1e6digit(-12, -6);
    add1e6digit(-6);
    return [minus, lowBits, highBits];
  }
  function int64toString(bitsLow, bitsHigh) {
    if (bitsHigh >>> 0 <= 2097151) {
      return `${TWO_PWR_32_DBL * bitsHigh + (bitsLow >>> 0)}`;
    }
    let t = bitsLow & 16777215;
    let n = (((bitsLow >>> 24) | (bitsHigh << 8)) >>> 0) & 16777215;
    let i = (bitsHigh >> 16) & 65535;
    let r = t + n * 6777216 + i * 6710656;
    let c = n + i * 8147497;
    let o = i * 2;
    let s = 10000000;
    if (r >= s) {
      c += Math.floor(r / s);
      r %= s;
    }
    if (c >= s) {
      o += Math.floor(c / s);
      c %= s;
    }
    function a(u, B) {
      let w = u ? String(u) : "";
      if (B) {
        return "0000000".slice(w.length) + w;
      }
      return w;
    }
    return a(o, 0) + a(c, o) + a(r, 1);
  }
  function varint32write(value, buf) {
    if (value >= 0) {
      while (value > 127) {
        buf.push((value & 127) | 128);
        value = value >>> 7;
      }
      buf.push(value);
    } else {
      for (let t = 0; t < 9; t++) {
        buf.push((value & 127) | 128);
        value = value >> 7;
      }
      buf.push(1);
    }
  }
  function varint32read() {
    let l = this.buf[this.pos++];
    let e = l & 127;
    if (!(l & 128)) {
      this.assertBounds();
      return e;
    }
    l = this.buf[this.pos++];
    e |= (l & 127) << 7;
    if (!(l & 128)) {
      this.assertBounds();
      return e;
    }
    l = this.buf[this.pos++];
    e |= (l & 127) << 14;
    if (!(l & 128)) {
      this.assertBounds();
      return e;
    }
    l = this.buf[this.pos++];
    e |= (l & 127) << 21;
    if (!(l & 128)) {
      this.assertBounds();
      return e;
    }
    l = this.buf[this.pos++];
    e |= (l & 15) << 28;
    for (let t = 5; l & 128 && t < 10; t++) {
      l = this.buf[this.pos++];
    }
    if (l & 128) {
      throw new Error("invalid varint");
    }
    this.assertBounds();
    return e >>> 0;
  }
  var BI;
  function detectBi() {
    let V = new DataView(new ArrayBuffer(8));
    BI =
      globalThis.BigInt !== undefined &&
      typeof V.getBigInt64 === "function" &&
      typeof V.getBigUint64 === "function" &&
      typeof V.setBigInt64 === "function" &&
      typeof V.setBigUint64 === "function"
        ? {
            MIN: BigInt("-9223372036854775808"),
            MAX: BigInt("9223372036854775807"),
            UMIN: BigInt("0"),
            UMAX: BigInt("18446744073709551615"),
            C: BigInt,
            V,
          }
        : undefined;
  }
  detectBi();
  function assertBi(bi) {
    if (!bi) {
      throw new Error(
        "BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support",
      );
    }
  }
  var RE_DECIMAL_STR = /^-?[0-9]+$/;
  var TWO_PWR_32 = 4294967296;
  var HALF_2_PWR_32 = 2147483648;
  var SharedPbLong = class {
    constructor(lo, hi) {
      this.lo = lo | 0;
      this.hi = hi | 0;
    }
    isZero() {
      return this.lo == 0 && this.hi == 0;
    }
    toNumber() {
      let result = this.hi * TWO_PWR_32 + (this.lo >>> 0);
      if (!Number.isSafeInteger(result)) {
        throw new Error("cannot convert to safe number");
      }
      return result;
    }
  };
  var PbULong = class extends SharedPbLong {
    static from(value) {
      if (BI) {
        switch (typeof value) {
          case "string":
            if (value == "0") {
              return this.ZERO;
            }
            if (value == "") {
              throw new Error("string is no integer");
            }
            value = BI.C(value);
          case "number":
            if (value === 0) {
              return this.ZERO;
            }
            value = BI.C(value);
          case "bigint":
            if (!value) {
              return this.ZERO;
            }
            if (value < BI.UMIN) {
              throw new Error("signed value for ulong");
            }
            if (value > BI.UMAX) {
              throw new Error("ulong too large");
            }
            BI.V.setBigUint64(0, value, true);
            return new PbULong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
        }
      } else {
        switch (typeof value) {
          case "string":
            if (value == "0") {
              return this.ZERO;
            }
            value = value.trim();
            if (!RE_DECIMAL_STR.test(value)) {
              throw new Error("string is no integer");
            }
            let [t, n, i] = int64fromString(value);
            if (t) {
              throw new Error("signed value for ulong");
            }
            return new PbULong(n, i);
          case "number":
            if (value == 0) {
              return this.ZERO;
            }
            if (!Number.isSafeInteger(value)) {
              throw new Error("number is no integer");
            }
            if (value < 0) {
              throw new Error("signed value for ulong");
            }
            return new PbULong(value, value / TWO_PWR_32);
        }
      }
      throw new Error(`unknown value ${typeof value}`);
    }
    toString() {
      if (BI) {
        return this.toBigInt().toString();
      }
      return int64toString(this.lo, this.hi);
    }
    toBigInt() {
      assertBi(BI);
      BI.V.setInt32(0, this.lo, true);
      BI.V.setInt32(4, this.hi, true);
      return BI.V.getBigUint64(0, true);
    }
  };
  PbULong.ZERO = new PbULong(0, 0);
  var PbLong = class extends SharedPbLong {
    static from(value) {
      if (BI) {
        switch (typeof value) {
          case "string":
            if (value == "0") {
              return this.ZERO;
            }
            if (value == "") {
              throw new Error("string is no integer");
            }
            value = BI.C(value);
          case "number":
            if (value === 0) {
              return this.ZERO;
            }
            value = BI.C(value);
          case "bigint":
            if (!value) {
              return this.ZERO;
            }
            if (value < BI.MIN) {
              throw new Error("signed long too small");
            }
            if (value > BI.MAX) {
              throw new Error("signed long too large");
            }
            BI.V.setBigInt64(0, value, true);
            return new PbLong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
        }
      } else {
        switch (typeof value) {
          case "string":
            if (value == "0") {
              return this.ZERO;
            }
            value = value.trim();
            if (!RE_DECIMAL_STR.test(value)) {
              throw new Error("string is no integer");
            }
            let [t, n, i] = int64fromString(value);
            if (t) {
              if (i > HALF_2_PWR_32 || (i == HALF_2_PWR_32 && n != 0)) {
                throw new Error("signed long too small");
              }
            } else if (i >= HALF_2_PWR_32) {
              throw new Error("signed long too large");
            }
            let pl = new PbLong(n, i);
            if (t) {
              return pl.negate();
            }
            return pl;
          case "number":
            if (value == 0) {
              return this.ZERO;
            }
            if (!Number.isSafeInteger(value)) {
              throw new Error("number is no integer");
            }
            if (value > 0) {
              return new PbLong(value, value / TWO_PWR_32);
            }
            return new PbLong(-value, -value / TWO_PWR_32).negate();
        }
      }
      throw new Error(`unknown value ${typeof value}`);
    }
    isNegative() {
      return (this.hi & HALF_2_PWR_32) !== 0;
    }
    negate() {
      let hi = ~this.hi;
      let lo = this.lo;
      if (lo) {
        lo = ~lo + 1;
      } else {
        hi += 1;
      }
      return new PbLong(lo, hi);
    }
    toString() {
      if (BI) {
        return this.toBigInt().toString();
      }
      if (this.isNegative()) {
        let e = this.negate();
        return `-${int64toString(e.lo, e.hi)}`;
      }
      return int64toString(this.lo, this.hi);
    }
    toBigInt() {
      assertBi(BI);
      BI.V.setInt32(0, this.lo, true);
      BI.V.setInt32(4, this.hi, true);
      return BI.V.getBigInt64(0, true);
    }
  };
  PbLong.ZERO = new PbLong(0, 0);
  var defaultsRead = {
    readUnknownField: true,
    readerFactory: (l) => new BinaryReader(l),
  };
  function binaryReadOptions(options) {
    if (options) {
      return Object.assign(Object.assign({}, defaultsRead), options);
    }
    return defaultsRead;
  }
  var BinaryReader = class {
    constructor(buf, textDecoder) {
      this.varint64 = varint64read;
      this.uint32 = varint32read;
      this.buf = buf;
      this.len = buf.length;
      this.pos = 0;
      this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
      this.textDecoder =
        textDecoder ??
        new TextDecoder("utf-8", {
          fatal: true,
          ignoreBOM: true,
        });
    }
    tag() {
      let tag = this.uint32();
      let fieldNo = tag >>> 3;
      let wireType = tag & 7;
      if (fieldNo <= 0 || wireType < 0 || wireType > 5) {
        throw new Error(
          `illegal tag: field no ${fieldNo} wire type ${wireType}`,
        );
      }
      return [fieldNo, wireType];
    }
    skip(wireType) {
      let start = this.pos;
      switch (wireType) {
        case WireType.Varint:
          while (this.buf[this.pos++] & 128);
          break;
        case WireType.Bit64:
          this.pos += 4;
        case WireType.Bit32:
          this.pos += 4;
          break;
        case WireType.LengthDelimited:
          let len = this.uint32();
          this.pos += len;
          break;
        case WireType.StartGroup:
          let t;
          while ((t = this.tag()[1]) !== WireType.EndGroup) {
            this.skip(t);
          }
          break;
        default:
          throw new Error(`cant skip wire type ${wireType}`);
      }
      this.assertBounds();
      return this.buf.subarray(start, this.pos);
    }
    assertBounds() {
      if (this.pos > this.len) {
        throw new RangeError("premature EOF");
      }
    }
    int32() {
      return this.uint32() | 0;
    }
    sint32() {
      let e = this.uint32();
      return (e >>> 1) ^ -(e & 1);
    }
    int64() {
      return new PbLong(...this.varint64());
    }
    uint64() {
      return new PbULong(...this.varint64());
    }
    sint64() {
      let [e, t] = this.varint64();
      let n = -(e & 1);
      e = ((e >>> 1) | ((t & 1) << 31)) ^ n;
      t = (t >>> 1) ^ n;
      return new PbLong(e, t);
    }
    bool() {
      let [e, t] = this.varint64();
      return e !== 0 || t !== 0;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, true);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, true);
    }
    fixed64() {
      return new PbULong(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return new PbLong(this.sfixed32(), this.sfixed32());
    }
    float() {
      return this.view.getFloat32((this.pos += 4) - 4, true);
    }
    double() {
      return this.view.getFloat64((this.pos += 8) - 8, true);
    }
    bytes() {
      let len = this.uint32();
      let start = this.pos;
      this.pos += len;
      this.assertBounds();
      return this.buf.subarray(start, start + len);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  };
  var import_fast_text_encoding10 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding11 = __toESM(require_fast_text_encoding());
  function assert(condition, msg) {
    if (!condition) {
      throw new Error(msg);
    }
  }
  var FLOAT32_MAX = 3.4028234663852886e38;
  var FLOAT32_MIN = -3.4028234663852886e38;
  var UINT32_MAX = 4294967295;
  var INT32_MAX = 2147483647;
  var INT32_MIN = -2147483648;
  function assertInt32(arg) {
    if (typeof arg !== "number") {
      throw new Error(`invalid int 32: ${typeof arg}`);
    }
    if (!Number.isInteger(arg) || arg > INT32_MAX || arg < INT32_MIN) {
      throw new Error(`invalid int 32: ${arg}`);
    }
  }
  function assertUInt32(arg) {
    if (typeof arg !== "number") {
      throw new Error(`invalid uint 32: ${typeof arg}`);
    }
    if (!Number.isInteger(arg) || arg > UINT32_MAX || arg < 0) {
      throw new Error(`invalid uint 32: ${arg}`);
    }
  }
  function assertFloat32(arg) {
    if (typeof arg !== "number") {
      throw new Error(`invalid float 32: ${typeof arg}`);
    }
    if (Number.isFinite(arg) && (arg > FLOAT32_MAX || arg < FLOAT32_MIN)) {
      throw new Error(`invalid float 32: ${arg}`);
    }
  }
  var defaultsWrite = {
    writeUnknownFields: true,
    writerFactory: () => new BinaryWriter(),
  };
  function binaryWriteOptions(options) {
    if (options) {
      return Object.assign(Object.assign({}, defaultsWrite), options);
    }
    return defaultsWrite;
  }
  var BinaryWriter = class {
    constructor(textEncoder) {
      this.stack = [];
      this.textEncoder = textEncoder ?? new TextEncoder();
      this.chunks = [];
      this.buf = [];
    }
    finish() {
      this.chunks.push(new Uint8Array(this.buf));
      let len = 0;
      for (let i = 0; i < this.chunks.length; i++) {
        len += this.chunks[i].length;
      }
      let bytes = new Uint8Array(len);
      let offset = 0;
      for (let i = 0; i < this.chunks.length; i++) {
        bytes.set(this.chunks[i], offset);
        offset += this.chunks[i].length;
      }
      this.chunks = [];
      return bytes;
    }
    fork() {
      this.stack.push({
        chunks: this.chunks,
        buf: this.buf,
      });
      this.chunks = [];
      this.buf = [];
      return this;
    }
    join() {
      let chunk = this.finish();
      let prev = this.stack.pop();
      if (!prev) {
        throw new Error("invalid state, fork stack empty");
      }
      this.chunks = prev.chunks;
      this.buf = prev.buf;
      this.uint32(chunk.byteLength);
      return this.raw(chunk);
    }
    tag(fieldNo, type) {
      return this.uint32(((fieldNo << 3) | type) >>> 0);
    }
    raw(chunk) {
      if (this.buf.length) {
        this.chunks.push(new Uint8Array(this.buf));
        this.buf = [];
      }
      this.chunks.push(chunk);
      return this;
    }
    uint32(value) {
      assertUInt32(value);
      while (value > 127) {
        this.buf.push((value & 127) | 128);
        value = value >>> 7;
      }
      this.buf.push(value);
      return this;
    }
    int32(value) {
      assertInt32(value);
      varint32write(value, this.buf);
      return this;
    }
    bool(value) {
      this.buf.push(value ? 1 : 0);
      return this;
    }
    bytes(value) {
      this.uint32(value.byteLength);
      return this.raw(value);
    }
    string(value) {
      let t = this.textEncoder.encode(value);
      this.uint32(t.byteLength);
      return this.raw(t);
    }
    float(value) {
      assertFloat32(value);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setFloat32(0, value, true);
      return this.raw(t);
    }
    double(value) {
      let t = new Uint8Array(8);
      new DataView(t.buffer).setFloat64(0, value, true);
      return this.raw(t);
    }
    fixed32(value) {
      assertUInt32(value);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setUint32(0, value, true);
      return this.raw(t);
    }
    sfixed32(value) {
      assertInt32(value);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setInt32(0, value, true);
      return this.raw(t);
    }
    sint32(value) {
      assertInt32(value);
      value = ((value << 1) ^ (value >> 31)) >>> 0;
      varint32write(value, this.buf);
      return this;
    }
    sfixed64(value) {
      let t = new Uint8Array(8);
      let n = new DataView(t.buffer);
      let i = PbLong.from(value);
      n.setInt32(0, i.lo, true);
      n.setInt32(4, i.hi, true);
      return this.raw(t);
    }
    fixed64(value) {
      let t = new Uint8Array(8);
      let n = new DataView(t.buffer);
      let i = PbULong.from(value);
      n.setInt32(0, i.lo, true);
      n.setInt32(4, i.hi, true);
      return this.raw(t);
    }
    int64(value) {
      let t = PbLong.from(value);
      varint64write(t.lo, t.hi, this.buf);
      return this;
    }
    sint64(value) {
      let t = PbLong.from(value);
      let n = t.hi >> 31;
      let i = (t.lo << 1) ^ n;
      let r = ((t.hi << 1) | (t.lo >>> 31)) ^ n;
      varint64write(i, r, this.buf);
      return this;
    }
    uint64(value) {
      let t = PbULong.from(value);
      varint64write(t.lo, t.hi, this.buf);
      return this;
    }
  };
  var import_fast_text_encoding12 = __toESM(require_fast_text_encoding());
  var defaultsJsonWrite = {
    emitDefaultValues: false,
    enumAsInteger: false,
    useProtoFieldName: false,
    prettySpaces: 0,
  };
  var defaultsJsonRead = {
    ignoreUnknownFields: false,
  };
  function jsonReadOptions(options) {
    if (options) {
      return Object.assign(Object.assign({}, defaultsJsonRead), options);
    }
    return defaultsJsonRead;
  }
  function jsonWriteOptions(options) {
    if (options) {
      return Object.assign(Object.assign({}, defaultsJsonWrite), options);
    }
    return defaultsJsonWrite;
  }
  var import_fast_text_encoding13 = __toESM(require_fast_text_encoding());
  var MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
  var import_fast_text_encoding14 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding15 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding16 = __toESM(require_fast_text_encoding());
  function lowerCamelCase(snakeCase) {
    let capNext = false;
    let sb = [];
    for (let n = 0; n < snakeCase.length; n++) {
      let i = snakeCase.charAt(n);
      if (i == "_") {
        capNext = true;
      } else if (/\d/.test(i)) {
        sb.push(i);
        capNext = true;
      } else if (capNext) {
        sb.push(i.toUpperCase());
        capNext = false;
      } else if (n == 0) {
        sb.push(i.toLowerCase());
      } else {
        sb.push(i);
      }
    }
    return sb.join("");
  }
  var ScalarType;
  ((l) => {
    l[(l.DOUBLE = 1)] = "DOUBLE";
    l[(l.FLOAT = 2)] = "FLOAT";
    l[(l.INT64 = 3)] = "INT64";
    l[(l.UINT64 = 4)] = "UINT64";
    l[(l.INT32 = 5)] = "INT32";
    l[(l.FIXED64 = 6)] = "FIXED64";
    l[(l.FIXED32 = 7)] = "FIXED32";
    l[(l.BOOL = 8)] = "BOOL";
    l[(l.STRING = 9)] = "STRING";
    l[(l.BYTES = 12)] = "BYTES";
    l[(l.UINT32 = 13)] = "UINT32";
    l[(l.SFIXED32 = 15)] = "SFIXED32";
    l[(l.SFIXED64 = 16)] = "SFIXED64";
    l[(l.SINT32 = 17)] = "SINT32";
    l[(l.SINT64 = 18)] = "SINT64";
  })(ScalarType || (ScalarType = {}));
  var LongType;
  ((l) => {
    l[(l.BIGINT = 0)] = "BIGINT";
    l[(l.STRING = 1)] = "STRING";
    l[(l.NUMBER = 2)] = "NUMBER";
  })(LongType || (LongType = {}));
  var RepeatType;
  ((l) => {
    l[(l.NO = 0)] = "NO";
    l[(l.PACKED = 1)] = "PACKED";
    l[(l.UNPACKED = 2)] = "UNPACKED";
  })(RepeatType || (RepeatType = {}));
  function normalizeFieldInfo(field) {
    field.localName = field.localName ?? lowerCamelCase(field.name);
    field.jsonName = field.jsonName ?? lowerCamelCase(field.name);
    field.repeat = field.repeat ?? RepeatType.NO;
    field.opt =
      field.opt ??
      (field.repeat || field.oneof ? false : field.kind == "message");
    return field;
  }
  var import_fast_text_encoding17 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding18 = __toESM(require_fast_text_encoding());
  function isOneofGroup(any) {
    if (
      typeof any !== "object" ||
      any === null ||
      !any.hasOwnProperty("oneofKind")
    ) {
      return false;
    }
    switch (typeof any.oneofKind) {
      case "string":
        if (any[any.oneofKind] === undefined) {
          return false;
        }
        return Object.keys(any).length == 2;
      case "undefined":
        return Object.keys(any).length == 1;
      default:
        return false;
    }
  }
  var ReflectionTypeCheck = class {
    constructor(info) {
      this.fields = info.fields ?? [];
    }
    prepare() {
      if (this.data) {
        return;
      }
      let req = [];
      let known = [];
      let oneofs = [];
      for (let field of this.fields) {
        if (field.oneof) {
          if (!oneofs.includes(field.oneof)) {
            oneofs.push(field.oneof);
            req.push(field.oneof);
            known.push(field.oneof);
          }
        } else {
          known.push(field.localName);
          switch (field.kind) {
            case "scalar":
            case "enum":
              if (!field.opt || field.repeat) {
                req.push(field.localName);
              }
              break;
            case "message":
              if (field.repeat) {
                req.push(field.localName);
              }
              break;
            case "map":
              req.push(field.localName);
              break;
          }
        }
      }
      this.data = {
        req,
        known,
        oneofs: Object.values(oneofs),
      };
    }
    is(message, depth, allowExcessProperties = false) {
      if (depth < 0) {
        return true;
      }
      if (message == null || typeof message !== "object") {
        return false;
      }
      this.prepare();
      let keys = Object.keys(message);
      let data = this.data;
      if (
        keys.length < data.req.length ||
        data.req.some((c) => !keys.includes(c)) ||
        (!allowExcessProperties && keys.some((c) => !data.known.includes(c)))
      ) {
        return false;
      }
      if (depth < 1) {
        return true;
      }
      for (let c of data.oneofs) {
        let o = message[c];
        if (!isOneofGroup(o)) {
          return false;
        }
        if (o.oneofKind === undefined) {
          continue;
        }
        let s = this.fields.find((a) => a.localName === o.oneofKind);
        if (
          !s ||
          !this.field(o[o.oneofKind], s, allowExcessProperties, depth)
        ) {
          return false;
        }
      }
      for (let c of this.fields) {
        if (
          c.oneof === undefined &&
          !this.field(message[c.localName], c, allowExcessProperties, depth)
        ) {
          return false;
        }
      }
      return true;
    }
    field(arg, field, allowExcessProperties, depth) {
      let repeated = field.repeat;
      switch (field.kind) {
        case "scalar":
          if (arg === undefined) {
            return field.opt;
          }
          if (repeated) {
            return this.scalars(arg, field.T, depth, field.L);
          }
          return this.scalar(arg, field.T, field.L);
        case "enum":
          if (arg === undefined) {
            return field.opt;
          }
          if (repeated) {
            return this.scalars(arg, ScalarType.INT32, depth);
          }
          return this.scalar(arg, ScalarType.INT32);
        case "message":
          if (arg === undefined) {
            return true;
          }
          if (repeated) {
            return this.messages(arg, field.T(), allowExcessProperties, depth);
          }
          return this.message(arg, field.T(), allowExcessProperties, depth);
        case "map":
          if (typeof arg !== "object" || arg === null) {
            return false;
          }
          if (depth < 2) {
            return true;
          }
          if (!this.mapKeys(arg, field.K, depth)) {
            return false;
          }
          switch (field.V.kind) {
            case "scalar":
              return this.scalars(
                Object.values(arg),
                field.V.T,
                depth,
                field.V.L,
              );
            case "enum":
              return this.scalars(Object.values(arg), ScalarType.INT32, depth);
            case "message":
              return this.messages(
                Object.values(arg),
                field.V.T(),
                allowExcessProperties,
                depth,
              );
          }
          break;
      }
      return true;
    }
    message(arg, type, allowExcessProperties, depth) {
      if (allowExcessProperties) {
        return type.isAssignable(arg, depth);
      }
      return type.is(arg, depth);
    }
    messages(arg, type, allowExcessProperties, depth) {
      if (!Array.isArray(arg)) {
        return false;
      }
      if (depth < 2) {
        return true;
      }
      if (allowExcessProperties) {
        for (let r = 0; r < arg.length && r < depth; r++) {
          if (!type.isAssignable(arg[r], depth - 1)) {
            return false;
          }
        }
      } else {
        for (let r = 0; r < arg.length && r < depth; r++) {
          if (!type.is(arg[r], depth - 1)) {
            return false;
          }
        }
      }
      return true;
    }
    scalar(arg, type, longType) {
      let argType = typeof arg;
      switch (type) {
        case ScalarType.UINT64:
        case ScalarType.FIXED64:
        case ScalarType.INT64:
        case ScalarType.SFIXED64:
        case ScalarType.SINT64:
          switch (longType) {
            case LongType.BIGINT:
              return argType == "bigint";
            case LongType.NUMBER:
              return argType == "number" && !isNaN(arg);
            default:
              return argType == "string";
          }
        case ScalarType.BOOL:
          return argType == "boolean";
        case ScalarType.STRING:
          return argType == "string";
        case ScalarType.BYTES:
          return arg instanceof Uint8Array;
        case ScalarType.DOUBLE:
        case ScalarType.FLOAT:
          return argType == "number" && !isNaN(arg);
        default:
          return argType == "number" && Number.isInteger(arg);
      }
    }
    scalars(arg, type, depth, longType) {
      if (!Array.isArray(arg)) {
        return false;
      }
      if (depth < 2) {
        return true;
      }
      if (Array.isArray(arg)) {
        for (let r = 0; r < arg.length && r < depth; r++) {
          if (!this.scalar(arg[r], type, longType)) {
            return false;
          }
        }
      }
      return true;
    }
    mapKeys(map, type, depth) {
      let keys = Object.keys(map);
      switch (type) {
        case ScalarType.INT32:
        case ScalarType.FIXED32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
        case ScalarType.UINT32:
          return this.scalars(
            keys.slice(0, depth).map((r) => parseInt(r)),
            type,
            depth,
          );
        case ScalarType.BOOL:
          return this.scalars(
            keys.slice(0, depth).map((r) => {
              if (r == "true") {
                return true;
              }
              if (r == "false") {
                return false;
              }
              return r;
            }),
            type,
            depth,
          );
        default:
          return this.scalars(keys, type, depth, LongType.STRING);
      }
    }
  };
  var import_fast_text_encoding19 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding20 = __toESM(require_fast_text_encoding());
  function reflectionLongConvert(long, type) {
    switch (type) {
      case LongType.BIGINT:
        return long.toBigInt();
      case LongType.NUMBER:
        return long.toNumber();
      default:
        return long.toString();
    }
  }
  var ReflectionJsonReader = class {
    constructor(info) {
      this.info = info;
    }
    prepare() {
      if (this.fMap === undefined) {
        this.fMap = {};
        let fieldsInput = this.info.fields ?? [];
        for (let field of fieldsInput) {
          this.fMap[field.name] = field;
          this.fMap[field.jsonName] = field;
          this.fMap[field.localName] = field;
        }
      }
    }
    assert(condition, fieldName, jsonValue) {
      if (!condition) {
        let what = typeofJsonValue(jsonValue);
        if (what == "number" || what == "boolean") {
          what = jsonValue.toString();
        }
        throw new Error(
          `Cannot parse JSON ${what} for ${this.info.typeName}#${fieldName}`,
        );
      }
    }
    read(input, message, options) {
      this.prepare();
      let oneofsHandled = [];
      for (let [jsonKey, jsonValue] of Object.entries(input)) {
        let field = this.fMap[jsonKey];
        if (!field) {
          if (!options.ignoreUnknownFields) {
            throw new Error(
              `Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${jsonKey}`,
            );
          }
          continue;
        }
        let localName = field.localName;
        let target;
        if (field.oneof) {
          if (
            jsonValue === null &&
            (field.kind !== "enum" ||
              field.T()[0] !== "google.protobuf.NullValue")
          ) {
            continue;
          }
          if (oneofsHandled.includes(field.oneof)) {
            throw new Error(
              `Multiple members of the oneof group "${field.oneof}" of ${this.info.typeName} are present in JSON.`,
            );
          }
          oneofsHandled.push(field.oneof);
          target = message[field.oneof] = {
            oneofKind: localName,
          };
        } else {
          target = message;
        }
        if (field.kind == "map") {
          if (jsonValue === null) {
            continue;
          }
          this.assert(isJsonObject(jsonValue), field.name, jsonValue);
          let u = target[localName];
          for (let [B, w] of Object.entries(jsonValue)) {
            this.assert(w !== null, `${field.name} map value`, null);
            let b;
            switch (field.V.kind) {
              case "message":
                b = field.V.T().internalJsonRead(w, options);
                break;
              case "enum":
                b = this.enum(
                  field.V.T(),
                  w,
                  field.name,
                  options.ignoreUnknownFields,
                );
                if (b === false) {
                  continue;
                }
                break;
              case "scalar":
                b = this.scalar(w, field.V.T, field.V.L, field.name);
                break;
            }
            this.assert(b !== undefined, `${field.name} map value`, w);
            let I = B;
            if (field.K == ScalarType.BOOL) {
              I = I == "true" ? true : I == "false" ? false : I;
            }
            I = this.scalar(I, field.K, LongType.STRING, field.name).toString();
            u[I] = b;
          }
        } else if (field.repeat) {
          if (jsonValue === null) {
            continue;
          }
          this.assert(Array.isArray(jsonValue), field.name, jsonValue);
          let u = target[localName];
          for (let B of jsonValue) {
            this.assert(B !== null, field.name, null);
            let w;
            switch (field.kind) {
              case "message":
                w = field.T().internalJsonRead(B, options);
                break;
              case "enum":
                w = this.enum(
                  field.T(),
                  B,
                  field.name,
                  options.ignoreUnknownFields,
                );
                if (w === false) {
                  continue;
                }
                break;
              case "scalar":
                w = this.scalar(B, field.T, field.L, field.name);
                break;
            }
            this.assert(w !== undefined, field.name, jsonValue);
            u.push(w);
          }
        } else {
          switch (field.kind) {
            case "message":
              if (
                jsonValue === null &&
                field.T().typeName != "google.protobuf.Value"
              ) {
                this.assert(
                  field.oneof === undefined,
                  `${field.name} (oneof member)`,
                  null,
                );
                continue;
              }
              target[localName] = field
                .T()
                .internalJsonRead(jsonValue, options, target[localName]);
              break;
            case "enum":
              let u = this.enum(
                field.T(),
                jsonValue,
                field.name,
                options.ignoreUnknownFields,
              );
              if (u === false) {
                continue;
              }
              target[localName] = u;
              break;
            case "scalar":
              target[localName] = this.scalar(
                jsonValue,
                field.T,
                field.L,
                field.name,
              );
              break;
          }
        }
      }
    }
    enum(type, json, fieldName, ignoreUnknownFields) {
      if (type[0] == "google.protobuf.NullValue") {
        assert(
          json === null || json === "NULL_VALUE",
          `Unable to parse field ${this.info.typeName}#${fieldName}, enum ${type[0]} only accepts null.`,
        );
      }
      if (json === null) {
        return 0;
      }
      switch (typeof json) {
        case "number":
          assert(
            Number.isInteger(json),
            `Unable to parse field ${this.info.typeName}#${fieldName}, enum can only be integral number, got ${json}.`,
          );
          return json;
        case "string":
          let localEnumName = json;
          if (type[2] && json.substring(0, type[2].length) === type[2]) {
            localEnumName = json.substring(type[2].length);
          }
          let enumNumber = type[1][localEnumName];
          if (typeof enumNumber === "undefined" && ignoreUnknownFields) {
            return false;
          }
          assert(
            typeof enumNumber === "number",
            `Unable to parse field ${this.info.typeName}#${fieldName}, enum ${type[0]} has no value for "${json}".`,
          );
          return enumNumber;
      }
      assert(
        false,
        `Unable to parse field ${this.info.typeName}#${fieldName}, cannot parse enum value from ${typeof json}".`,
      );
    }
    scalar(json, type, longType, fieldName) {
      let errorMessage;
      try {
        switch (type) {
          case ScalarType.DOUBLE:
          case ScalarType.FLOAT:
            if (json === null) {
              return 0;
            }
            if (json === "NaN") {
              return Number.NaN;
            }
            if (json === "Infinity") {
              return Number.POSITIVE_INFINITY;
            }
            if (json === "-Infinity") {
              return Number.NEGATIVE_INFINITY;
            }
            if (json === "") {
              errorMessage = "empty string";
              break;
            }
            if (
              typeof json === "string" &&
              json.trim().length !== json.length
            ) {
              errorMessage = "extra whitespace";
              break;
            }
            if (typeof json !== "string" && typeof json !== "number") {
              break;
            }
            let float = Number(json);
            if (Number.isNaN(float)) {
              errorMessage = "not a number";
              break;
            }
            if (!Number.isFinite(float)) {
              errorMessage = "too large or small";
              break;
            }
            if (type == ScalarType.FLOAT) {
              assertFloat32(float);
            }
            return float;
          case ScalarType.INT32:
          case ScalarType.FIXED32:
          case ScalarType.SFIXED32:
          case ScalarType.SINT32:
          case ScalarType.UINT32:
            if (json === null) {
              return 0;
            }
            let int32;
            if (typeof json === "number") {
              int32 = json;
            } else if (json === "") {
              errorMessage = "empty string";
            } else {
              if (typeof json === "string") {
                if (json.trim().length !== json.length) {
                  errorMessage = "extra whitespace";
                } else {
                  int32 = Number(json);
                }
              }
            }
            if (int32 === undefined) {
              break;
            }
            if (type == ScalarType.UINT32) {
              assertUInt32(int32);
            } else {
              assertInt32(int32);
            }
            return int32;
          case ScalarType.INT64:
          case ScalarType.SFIXED64:
          case ScalarType.SINT64:
            if (json === null) {
              return reflectionLongConvert(PbLong.ZERO, longType);
            }
            if (typeof json !== "number" && typeof json !== "string") {
              break;
            }
            return reflectionLongConvert(PbLong.from(json), longType);
          case ScalarType.FIXED64:
          case ScalarType.UINT64:
            if (json === null) {
              return reflectionLongConvert(PbULong.ZERO, longType);
            }
            if (typeof json !== "number" && typeof json !== "string") {
              break;
            }
            return reflectionLongConvert(PbULong.from(json), longType);
          case ScalarType.BOOL:
            if (json === null) {
              return false;
            }
            if (typeof json !== "boolean") {
              break;
            }
            return json;
          case ScalarType.STRING:
            if (json === null) {
              return "";
            }
            if (typeof json !== "string") {
              errorMessage = "extra whitespace";
              break;
            }
            try {
              encodeURIComponent(json);
            } catch (s) {
              s = "invalid UTF8";
              break;
            }
            return json;
          case ScalarType.BYTES:
            if (json === null || json === "") {
              return new Uint8Array(0);
            }
            if (typeof json !== "string") {
              break;
            }
            return base64decode(json);
        }
      } catch (error) {
        errorMessage = error.message;
      }
      this.assert(
        false,
        fieldName + (errorMessage ? ` - ${errorMessage}` : ""),
        json,
      );
    }
  };
  var import_fast_text_encoding21 = __toESM(require_fast_text_encoding());
  var ReflectionJsonWriter = class {
    constructor(info) {
      this.fields = info.fields ?? [];
    }
    write(message, options) {
      let json = {};
      let source = message;
      for (let field of this.fields) {
        if (!field.oneof) {
          let a = this.field(field, source[field.localName], options);
          if (a !== undefined) {
            json[options.useProtoFieldName ? field.name : field.jsonName] = a;
          }
          continue;
        }
        let group = source[field.oneof];
        if (group.oneofKind !== field.localName) {
          continue;
        }
        let opt =
          field.kind == "scalar" || field.kind == "enum"
            ? Object.assign(Object.assign({}, options), {
                emitDefaultValues: true,
              })
            : options;
        let s = this.field(field, group[field.localName], opt);
        assert(s !== undefined);
        json[options.useProtoFieldName ? field.name : field.jsonName] = s;
      }
      return json;
    }
    field(field, value, options) {
      let jsonValue;
      if (field.kind == "map") {
        assert(typeof value === "object" && value !== null);
        let r = {};
        switch (field.V.kind) {
          case "scalar":
            for (let [s, a] of Object.entries(value)) {
              let u = this.scalar(field.V.T, a, field.name, false, true);
              assert(u !== undefined);
              r[s.toString()] = u;
            }
            break;
          case "message":
            let c = field.V.T();
            for (let [s, a] of Object.entries(value)) {
              let u = this.message(c, a, field.name, options);
              assert(u !== undefined);
              r[s.toString()] = u;
            }
            break;
          case "enum":
            let o = field.V.T();
            for (let [s, a] of Object.entries(value)) {
              assert(a === undefined || typeof a === "number");
              let u = this.enum(
                o,
                a,
                field.name,
                false,
                true,
                options.enumAsInteger,
              );
              assert(u !== undefined);
              r[s.toString()] = u;
            }
            break;
        }
        if (options.emitDefaultValues || Object.keys(r).length > 0) {
          jsonValue = r;
        }
      } else if (field.repeat) {
        assert(Array.isArray(value));
        let r = [];
        switch (field.kind) {
          case "scalar":
            for (let s = 0; s < value.length; s++) {
              let a = this.scalar(
                field.T,
                value[s],
                field.name,
                field.opt,
                true,
              );
              assert(a !== undefined);
              r.push(a);
            }
            break;
          case "enum":
            let c = field.T();
            for (let s = 0; s < value.length; s++) {
              assert(value[s] === undefined || typeof value[s] === "number");
              let a = this.enum(
                c,
                value[s],
                field.name,
                field.opt,
                true,
                options.enumAsInteger,
              );
              assert(a !== undefined);
              r.push(a);
            }
            break;
          case "message":
            let o = field.T();
            for (let s = 0; s < value.length; s++) {
              let a = this.message(o, value[s], field.name, options);
              assert(a !== undefined);
              r.push(a);
            }
            break;
        }
        if (
          options.emitDefaultValues ||
          r.length > 0 ||
          options.emitDefaultValues
        ) {
          jsonValue = r;
        }
      } else {
        switch (field.kind) {
          case "scalar":
            jsonValue = this.scalar(
              field.T,
              value,
              field.name,
              field.opt,
              options.emitDefaultValues,
            );
            break;
          case "enum":
            jsonValue = this.enum(
              field.T(),
              value,
              field.name,
              field.opt,
              options.emitDefaultValues,
              options.enumAsInteger,
            );
            break;
          case "message":
            jsonValue = this.message(field.T(), value, field.name, options);
            break;
        }
      }
      return jsonValue;
    }
    enum(type, value, fieldName, optional, emitDefaultValues, enumAsInteger) {
      if (type[0] == "google.protobuf.NullValue") {
        if (!emitDefaultValues && !optional) {
          return undefined;
        }
        return null;
      }
      if (value === undefined) {
        assert(optional);
        return;
      }
      if (!(value === 0 && !emitDefaultValues && !optional)) {
        assert(typeof value === "number");
        assert(Number.isInteger(value));
        if (enumAsInteger || !type[1].hasOwnProperty(value)) {
          return value;
        }
        if (type[2]) {
          return type[2] + type[1][value];
        }
        return type[1][value];
      }
    }
    message(type, value, fieldName, options) {
      if (value === undefined) {
        if (options.emitDefaultValues) {
          return null;
        }
        return undefined;
      }
      return type.internalJsonWrite(value, options);
    }
    scalar(type, value, fieldName, optional, emitDefaultValues) {
      if (value === undefined) {
        assert(optional);
        return;
      }
      let ed = emitDefaultValues || optional;
      switch (type) {
        case ScalarType.INT32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
          if (value === 0) {
            return ed ? 0 : undefined;
          }
          assertInt32(value);
          return value;
        case ScalarType.FIXED32:
        case ScalarType.UINT32:
          if (value === 0) {
            return ed ? 0 : undefined;
          }
          assertUInt32(value);
          return value;
        case ScalarType.FLOAT:
          assertFloat32(value);
        case ScalarType.DOUBLE:
          if (value === 0) {
            if (ed) {
              return 0;
            }
            return undefined;
          }
          assert(typeof value === "number");
          if (Number.isNaN(value)) {
            return "NaN";
          }
          if (value === Number.POSITIVE_INFINITY) {
            return "Infinity";
          }
          if (value === Number.NEGATIVE_INFINITY) {
            return "-Infinity";
          }
          return value;
        case ScalarType.STRING:
          if (value === "") {
            return ed ? "" : undefined;
          }
          assert(typeof value === "string");
          return value;
        case ScalarType.BOOL:
          if (value === false) {
            return ed ? false : undefined;
          }
          assert(typeof value === "boolean");
          return value;
        case ScalarType.UINT64:
        case ScalarType.FIXED64:
          assert(
            typeof value === "number" ||
              typeof value === "string" ||
              typeof value === "bigint",
          );
          let o = PbULong.from(value);
          if (o.isZero() && !ed) {
            return undefined;
          }
          return o.toString();
        case ScalarType.INT64:
        case ScalarType.SFIXED64:
        case ScalarType.SINT64:
          assert(
            typeof value === "number" ||
              typeof value === "string" ||
              typeof value === "bigint",
          );
          let s = PbLong.from(value);
          if (s.isZero() && !ed) {
            return undefined;
          }
          return s.toString();
        case ScalarType.BYTES:
          assert(value instanceof Uint8Array);
          if (value.byteLength) {
            return base64encode(value);
          }
          if (ed) {
            return "";
          }
          return undefined;
      }
    }
  };
  var import_fast_text_encoding22 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding23 = __toESM(require_fast_text_encoding());
  function reflectionScalarDefault(type, longType = LongType.STRING) {
    switch (type) {
      case ScalarType.BOOL:
        return false;
      case ScalarType.UINT64:
      case ScalarType.FIXED64:
        return reflectionLongConvert(PbULong.ZERO, longType);
      case ScalarType.INT64:
      case ScalarType.SFIXED64:
      case ScalarType.SINT64:
        return reflectionLongConvert(PbLong.ZERO, longType);
      case ScalarType.DOUBLE:
      case ScalarType.FLOAT:
        return 0;
      case ScalarType.BYTES:
        return new Uint8Array(0);
      case ScalarType.STRING:
        return "";
      default:
        return 0;
    }
  }
  var ReflectionBinaryReader = class {
    constructor(info) {
      this.info = info;
    }
    prepare() {
      if (!this.fieldNoToField) {
        let fieldsInput = this.info.fields ?? [];
        this.fieldNoToField = new Map(fieldsInput.map((n) => [n.no, n]));
      }
    }
    read(reader, message, options, remainingLength) {
      this.prepare();
      let end =
        remainingLength === undefined
          ? reader.len
          : reader.pos + remainingLength;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        let field = this.fieldNoToField.get(fieldNo);
        if (!field) {
          let w = options.readUnknownField;
          if (w == "throw") {
            throw new Error(
              `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.info.typeName}`,
            );
          }
          let b = reader.skip(wireType);
          if (w !== false) {
            (w === true ? UnknownFieldHandler.onRead : w)(
              this.info.typeName,
              message,
              fieldNo,
              wireType,
              b,
            );
          }
          continue;
        }
        let target = message;
        let repeated = field.repeat;
        let localName = field.localName;
        if (field.oneof) {
          target = target[field.oneof];
          if (target.oneofKind !== localName) {
            target = message[field.oneof] = {
              oneofKind: localName,
            };
          }
        }
        switch (field.kind) {
          case "scalar":
          case "enum":
            let w = field.kind == "enum" ? ScalarType.INT32 : field.T;
            let b = field.kind == "scalar" ? field.L : undefined;
            if (repeated) {
              let N = target[localName];
              if (
                wireType == WireType.LengthDelimited &&
                w != ScalarType.STRING &&
                w != ScalarType.BYTES
              ) {
                let k = reader.uint32() + reader.pos;
                while (reader.pos < k) {
                  N.push(this.scalar(reader, w, b));
                }
              } else {
                N.push(this.scalar(reader, w, b));
              }
            } else {
              target[localName] = this.scalar(reader, w, b);
            }
            break;
          case "message":
            if (repeated) {
              let N = target[localName];
              let k = field
                .T()
                .internalBinaryRead(reader, reader.uint32(), options);
              N.push(k);
            } else {
              target[localName] = field
                .T()
                .internalBinaryRead(
                  reader,
                  reader.uint32(),
                  options,
                  target[localName],
                );
            }
            break;
          case "map":
            let [I, $] = this.mapEntry(field, reader, options);
            target[localName][I] = $;
            break;
        }
      }
    }
    mapEntry(field, reader, options) {
      let length = reader.uint32();
      let end = reader.pos + length;
      let key;
      let val;
      while (reader.pos < end) {
        let [s, a] = reader.tag();
        switch (s) {
          case 1:
            if (field.K == ScalarType.BOOL) {
              key = reader.bool().toString();
            } else {
              key = this.scalar(reader, field.K, LongType.STRING);
            }
            break;
          case 2:
            switch (field.V.kind) {
              case "scalar":
                val = this.scalar(reader, field.V.T, field.V.L);
                break;
              case "enum":
                val = reader.int32();
                break;
              case "message":
                val = field.V.T().internalBinaryRead(
                  reader,
                  reader.uint32(),
                  options,
                );
                break;
            }
            break;
          default:
            throw new Error(
              `Unknown field ${s} (wire type ${a}) in map entry for ${this.info.typeName}#${field.name}`,
            );
        }
      }
      if (key === undefined) {
        let s = reflectionScalarDefault(field.K);
        key = field.K == ScalarType.BOOL ? s.toString() : s;
      }
      if (val === undefined) {
        switch (field.V.kind) {
          case "scalar":
            val = reflectionScalarDefault(field.V.T, field.V.L);
            break;
          case "enum":
            val = 0;
            break;
          case "message":
            val = field.V.T().create();
            break;
        }
      }
      return [key, val];
    }
    scalar(reader, type, longType) {
      switch (type) {
        case ScalarType.INT32:
          return reader.int32();
        case ScalarType.STRING:
          return reader.string();
        case ScalarType.BOOL:
          return reader.bool();
        case ScalarType.DOUBLE:
          return reader.double();
        case ScalarType.FLOAT:
          return reader.float();
        case ScalarType.INT64:
          return reflectionLongConvert(reader.int64(), longType);
        case ScalarType.UINT64:
          return reflectionLongConvert(reader.uint64(), longType);
        case ScalarType.FIXED64:
          return reflectionLongConvert(reader.fixed64(), longType);
        case ScalarType.FIXED32:
          return reader.fixed32();
        case ScalarType.BYTES:
          return reader.bytes();
        case ScalarType.UINT32:
          return reader.uint32();
        case ScalarType.SFIXED32:
          return reader.sfixed32();
        case ScalarType.SFIXED64:
          return reflectionLongConvert(reader.sfixed64(), longType);
        case ScalarType.SINT32:
          return reader.sint32();
        case ScalarType.SINT64:
          return reflectionLongConvert(reader.sint64(), longType);
      }
    }
  };
  var import_fast_text_encoding24 = __toESM(require_fast_text_encoding());
  var ReflectionBinaryWriter = class {
    constructor(info) {
      this.info = info;
    }
    prepare() {
      if (!this.fields) {
        let fieldsInput = this.info.fields ? this.info.fields.concat() : [];
        this.fields = fieldsInput.sort((t, n) => t.no - n.no);
      }
    }
    write(message, writer, options) {
      this.prepare();
      for (let field of this.fields) {
        let value;
        let emitDefault;
        let repeated = field.repeat;
        let localName = field.localName;
        if (field.oneof) {
          let u = message[field.oneof];
          if (u.oneofKind !== localName) {
            continue;
          }
          value = u[localName];
          emitDefault = true;
        } else {
          value = message[localName];
          emitDefault = false;
        }
        switch (field.kind) {
          case "scalar":
          case "enum":
            let u = field.kind == "enum" ? ScalarType.INT32 : field.T;
            if (repeated) {
              assert(Array.isArray(value));
              if (repeated == RepeatType.PACKED) {
                this.packed(writer, u, field.no, value);
              } else {
                for (let B of value) {
                  this.scalar(writer, u, field.no, B, true);
                }
              }
            } else {
              if (value === undefined) {
                assert(field.opt);
              } else {
                this.scalar(
                  writer,
                  u,
                  field.no,
                  value,
                  emitDefault || field.opt,
                );
              }
            }
            break;
          case "message":
            if (repeated) {
              assert(Array.isArray(value));
              for (let B of value) {
                this.message(writer, options, field.T(), field.no, B);
              }
            } else {
              this.message(writer, options, field.T(), field.no, value);
            }
            break;
          case "map":
            assert(typeof value === "object" && value !== null);
            for (let [B, w] of Object.entries(value)) {
              this.mapEntry(writer, options, field, B, w);
            }
            break;
        }
      }
      let n_writeUnknownFields = options.writeUnknownFields;
      if (n_writeUnknownFields !== false) {
        (n_writeUnknownFields === true
          ? UnknownFieldHandler.onWrite
          : n_writeUnknownFields)(this.info.typeName, message, writer);
      }
    }
    mapEntry(writer, options, field, key, value) {
      writer.tag(field.no, WireType.LengthDelimited);
      writer.fork();
      let keyValue = key;
      switch (field.K) {
        case ScalarType.INT32:
        case ScalarType.FIXED32:
        case ScalarType.UINT32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
          keyValue = Number.parseInt(key);
          break;
        case ScalarType.BOOL:
          assert(key == "true" || key == "false");
          keyValue = key == "true";
          break;
      }
      this.scalar(writer, field.K, 1, keyValue, true);
      switch (field.V.kind) {
        case "scalar":
          this.scalar(writer, field.V.T, 2, value, true);
          break;
        case "enum":
          this.scalar(writer, ScalarType.INT32, 2, value, true);
          break;
        case "message":
          this.message(writer, options, field.V.T(), 2, value);
          break;
      }
      writer.join();
    }
    message(writer, options, handler, fieldNo, value) {
      if (value !== undefined) {
        handler.internalBinaryWrite(
          value,
          writer.tag(fieldNo, WireType.LengthDelimited).fork(),
          options,
        );
        writer.join();
      }
    }
    scalar(writer, type, fieldNo, value, emitDefault) {
      let [wireType, method, isDefault] = this.scalarInfo(type, value);
      if (!isDefault || emitDefault) {
        writer.tag(fieldNo, wireType);
        writer[method](value);
      }
    }
    packed(writer, type, fieldNo, value) {
      if (!value.length) {
        return;
      }
      assert(type !== ScalarType.BYTES && type !== ScalarType.STRING);
      writer.tag(fieldNo, WireType.LengthDelimited);
      writer.fork();
      let [, method] = this.scalarInfo(type);
      for (let c = 0; c < value.length; c++) {
        writer[method](value[c]);
      }
      writer.join();
    }
    scalarInfo(type, value) {
      let wireType = WireType.Varint;
      let method;
      let isDefault = value === undefined;
      let isIntZero = value === 0;
      switch (type) {
        case ScalarType.INT32:
          method = "int32";
          break;
        case ScalarType.STRING:
          isIntZero = isDefault || !value.length;
          wireType = WireType.LengthDelimited;
          method = "string";
          break;
        case ScalarType.BOOL:
          isIntZero = value === false;
          method = "bool";
          break;
        case ScalarType.UINT32:
          method = "uint32";
          break;
        case ScalarType.DOUBLE:
          wireType = WireType.Bit64;
          method = "double";
          break;
        case ScalarType.FLOAT:
          wireType = WireType.Bit32;
          method = "float";
          break;
        case ScalarType.INT64:
          isIntZero = isDefault || PbLong.from(value).isZero();
          method = "int64";
          break;
        case ScalarType.UINT64:
          isIntZero = isDefault || PbULong.from(value).isZero();
          method = "uint64";
          break;
        case ScalarType.FIXED64:
          isIntZero = isDefault || PbULong.from(value).isZero();
          wireType = WireType.Bit64;
          method = "fixed64";
          break;
        case ScalarType.BYTES:
          isIntZero = isDefault || !value.byteLength;
          wireType = WireType.LengthDelimited;
          method = "bytes";
          break;
        case ScalarType.FIXED32:
          wireType = WireType.Bit32;
          method = "fixed32";
          break;
        case ScalarType.SFIXED32:
          wireType = WireType.Bit32;
          method = "sfixed32";
          break;
        case ScalarType.SFIXED64:
          isIntZero = isDefault || PbLong.from(value).isZero();
          wireType = WireType.Bit64;
          method = "sfixed64";
          break;
        case ScalarType.SINT32:
          method = "sint32";
          break;
        case ScalarType.SINT64:
          isIntZero = isDefault || PbLong.from(value).isZero();
          method = "sint64";
          break;
      }
      return [wireType, method, isDefault || isIntZero];
    }
  };
  var import_fast_text_encoding25 = __toESM(require_fast_text_encoding());
  function reflectionCreate(type) {
    let msg = type.messagePrototype
      ? Object.create(type.messagePrototype)
      : Object.defineProperty({}, MESSAGE_TYPE, {
          value: type,
        });
    for (let field of type.fields) {
      let name = field.localName;
      if (!field.opt) {
        if (field.oneof) {
          msg[field.oneof] = {
            oneofKind: undefined,
          };
        } else if (field.repeat) {
          msg[name] = [];
        } else {
          switch (field.kind) {
            case "scalar":
              msg[name] = reflectionScalarDefault(field.T, field.L);
              break;
            case "enum":
              msg[name] = 0;
              break;
            case "map":
              msg[name] = {};
              break;
          }
        }
      }
    }
    return msg;
  }
  var import_fast_text_encoding26 = __toESM(require_fast_text_encoding());
  function reflectionMergePartial(info, target, source) {
    let fieldValue;
    let input = source;
    let output;
    for (let field of info.fields) {
      let name = field.localName;
      if (field.oneof) {
        let group = input[field.oneof];
        if (group?.oneofKind == null) {
          continue;
        }
        fieldValue = group[name];
        output = target[field.oneof];
        output.oneofKind = group.oneofKind;
        if (fieldValue == null) {
          delete output[name];
          continue;
        }
      } else {
        fieldValue = input[name];
        output = target;
        if (fieldValue == null) {
          continue;
        }
      }
      if (field.repeat) {
        output[name].length = fieldValue.length;
      }
      switch (field.kind) {
        case "scalar":
        case "enum":
          if (field.repeat) {
            for (let a = 0; a < fieldValue.length; a++) {
              output[name][a] = fieldValue[a];
            }
          } else {
            output[name] = fieldValue;
          }
          break;
        case "message":
          let group = field.T();
          if (field.repeat) {
            for (let a = 0; a < fieldValue.length; a++) {
              output[name][a] = group.create(fieldValue[a]);
            }
          } else {
            if (output[name] === undefined) {
              output[name] = group.create(fieldValue);
            } else {
              group.mergePartial(output[name], fieldValue);
            }
          }
          break;
        case "map":
          switch (field.V.kind) {
            case "scalar":
            case "enum":
              Object.assign(output[name], fieldValue);
              break;
            case "message":
              let a = field.V.T();
              for (let u of Object.keys(fieldValue)) {
                output[name][u] = a.create(fieldValue[u]);
              }
              break;
          }
          break;
      }
    }
  }
  var import_fast_text_encoding27 = __toESM(require_fast_text_encoding());
  function reflectionEquals(info, a, b) {
    if (a === b) {
      return true;
    }
    if (!a || !b) {
      return false;
    }
    for (let field of info.fields) {
      let localName = field.localName;
      let val_a = field.oneof ? a[field.oneof][localName] : a[localName];
      let val_b = field.oneof ? b[field.oneof][localName] : b[localName];
      switch (field.kind) {
        case "enum":
        case "scalar":
          let scalarType = field.kind == "enum" ? ScalarType.INT32 : field.T;
          if (
            !(field.repeat
              ? repeatedPrimitiveEq(scalarType, val_a, val_b)
              : primitiveEq(scalarType, val_a, val_b))
          ) {
            return false;
          }
          break;
        case "map":
          if (
            !(field.V.kind == "message"
              ? repeatedMsgEq(
                  field.V.T(),
                  objectValues(val_a),
                  objectValues(val_b),
                )
              : repeatedPrimitiveEq(
                  field.V.kind == "enum" ? ScalarType.INT32 : field.V.T,
                  objectValues(val_a),
                  objectValues(val_b),
                ))
          ) {
            return false;
          }
          break;
        case "message":
          let messageType = field.T();
          if (
            !(field.repeat
              ? repeatedMsgEq(messageType, val_a, val_b)
              : messageType.equals(val_a, val_b))
          ) {
            return false;
          }
          break;
      }
    }
    return true;
  }
  var objectValues = Object.values;
  function primitiveEq(type, a, b) {
    if (a === b) {
      return true;
    }
    if (type !== ScalarType.BYTES) {
      return false;
    }
    let ba = a;
    let bb = b;
    if (ba.length !== bb.length) {
      return false;
    }
    for (let r = 0; r < ba.length; r++) {
      if (ba[r] != bb[r]) {
        return false;
      }
    }
    return true;
  }
  function repeatedPrimitiveEq(type, a, b) {
    if (a.length !== b.length) {
      return false;
    }
    for (let n = 0; n < a.length; n++) {
      if (!primitiveEq(type, a[n], b[n])) {
        return false;
      }
    }
    return true;
  }
  function repeatedMsgEq(type, a, b) {
    if (a.length !== b.length) {
      return false;
    }
    for (let n = 0; n < a.length; n++) {
      if (!type.equals(a[n], b[n])) {
        return false;
      }
    }
    return true;
  }
  var baseDescriptors = Object.getOwnPropertyDescriptors(
    Object.getPrototypeOf({}),
  );
  var MessageType = class {
    constructor(name, fields, options) {
      this.defaultCheckDepth = 16;
      this.typeName = name;
      this.fields = fields.map(normalizeFieldInfo);
      this.options = options ?? {};
      this.messagePrototype = Object.create(
        null,
        Object.assign(Object.assign({}, baseDescriptors), {
          [MESSAGE_TYPE]: {
            value: this,
          },
        }),
      );
      this.refTypeCheck = new ReflectionTypeCheck(this);
      this.refJsonReader = new ReflectionJsonReader(this);
      this.refJsonWriter = new ReflectionJsonWriter(this);
      this.refBinReader = new ReflectionBinaryReader(this);
      this.refBinWriter = new ReflectionBinaryWriter(this);
    }
    create(value) {
      let message = reflectionCreate(this);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    clone(message) {
      let copy = this.create();
      reflectionMergePartial(this, copy, message);
      return copy;
    }
    equals(a, b) {
      return reflectionEquals(this, a, b);
    }
    is(arg, depth = this.defaultCheckDepth) {
      return this.refTypeCheck.is(arg, depth, false);
    }
    isAssignable(arg, depth = this.defaultCheckDepth) {
      return this.refTypeCheck.is(arg, depth, true);
    }
    mergePartial(target, source) {
      reflectionMergePartial(this, target, source);
    }
    fromBinary(data, options) {
      let opt = binaryReadOptions(options);
      return this.internalBinaryRead(
        opt.readerFactory(data),
        data.byteLength,
        opt,
      );
    }
    fromJson(json, options) {
      return this.internalJsonRead(json, jsonReadOptions(options));
    }
    fromJsonString(json, options) {
      let value = JSON.parse(json);
      return this.fromJson(value, options);
    }
    toJson(message, options) {
      return this.internalJsonWrite(message, jsonWriteOptions(options));
    }
    toJsonString(message, options) {
      let value = this.toJson(message, options);
      return JSON.stringify(value, null, options?.prettySpaces ?? 0);
    }
    toBinary(message, options) {
      let opt = binaryWriteOptions(options);
      return this.internalBinaryWrite(
        message,
        opt.writerFactory(),
        opt,
      ).finish();
    }
    internalJsonRead(json, options, target) {
      if (json !== null && typeof json === "object" && !Array.isArray(json)) {
        let message = target ?? this.create();
        this.refJsonReader.read(json, message, options);
        return message;
      }
      throw new Error(
        `Unable to parse message ${this.typeName} from JSON ${typeofJsonValue(json)}.`,
      );
    }
    internalJsonWrite(message, options) {
      return this.refJsonWriter.write(message, options);
    }
    internalBinaryWrite(message, writer, options) {
      this.refBinWriter.write(message, writer, options);
      return writer;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      this.refBinReader.read(reader, message, options, length);
      return message;
    }
  };
  var import_fast_text_encoding28 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding29 = __toESM(require_fast_text_encoding(), 1);
  // ---- protobuf messages (YouTube InnerTube responses) ----
  var Label$Type = class extends MessageType {
    constructor() {
      super("youtube.component.Label", [
        {
          no: 1,
          name: "runs",
          kind: "message",
          repeat: 1,
          T: () => Run,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.runs = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.runs.push(
              Run.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.runs.length; i++) {
        Run.internalBinaryWrite(
          message.runs[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Label = new Label$Type();
  var Run$Type = class extends MessageType {
    constructor() {
      super("youtube.component.Run", [
        {
          no: 1,
          name: "text",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.text = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.text = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.text !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.text);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Run = new Run$Type();
  var import_fast_text_encoding30 = __toESM(require_fast_text_encoding(), 1);
  var ResponseContext$Type = class extends MessageType {
    constructor() {
      super("youtube.component.ResponseContext", [
        {
          no: 6,
          name: "serviceTrackingParams",
          kind: "message",
          repeat: 1,
          T: () => ServiceTrackingParam,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.serviceTrackingParams = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 6:
            message.serviceTrackingParams.push(
              ServiceTrackingParam.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.serviceTrackingParams.length; i++) {
        ServiceTrackingParam.internalBinaryWrite(
          message.serviceTrackingParams[i],
          writer.tag(6, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ResponseContext = new ResponseContext$Type();
  var ServiceTrackingParam$Type = class extends MessageType {
    constructor() {
      super("youtube.component.ServiceTrackingParam", [
        {
          no: 1,
          name: "service",
          kind: "scalar",
          T: 5,
        },
        {
          no: 2,
          name: "params",
          kind: "message",
          repeat: 1,
          T: () => Param,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.service = 0;
      message.params = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.service = reader.int32();
            break;
          case 2:
            message.params.push(
              Param.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.service !== 0) {
        writer.tag(1, WireType.Varint).int32(message.service);
      }
      for (let i = 0; i < message.params.length; i++) {
        Param.internalBinaryWrite(
          message.params[i],
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ServiceTrackingParam = new ServiceTrackingParam$Type();
  var Param$Type = class extends MessageType {
    constructor() {
      super("youtube.component.Param", [
        {
          no: 1,
          name: "key",
          kind: "scalar",
          T: 9,
        },
        {
          no: 2,
          name: "value",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.key = "";
      message.value = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.key = reader.string();
            break;
          case 2:
            message.value = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.key !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.key);
      }
      if (message.value !== "") {
        writer.tag(2, WireType.LengthDelimited).string(message.value);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Param = new Param$Type();
  var Browse$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.Browse", [
        {
          no: 1,
          name: "responseContext",
          kind: "message",
          T: () => ResponseContext,
        },
        {
          no: 9,
          name: "content",
          kind: "message",
          T: () => BrowseContent,
        },
        {
          no: 10,
          name: "onResponseReceivedAction",
          kind: "message",
          T: () => BrowseContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.responseContext = ResponseContext.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.responseContext,
            );
            break;
          case 9:
            message.content = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.content,
            );
            break;
          case 10:
            message.onResponseReceivedAction = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.onResponseReceivedAction,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.responseContext) {
        ResponseContext.internalBinaryWrite(
          message.responseContext,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.content) {
        BrowseContent.internalBinaryWrite(
          message.content,
          writer.tag(9, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.onResponseReceivedAction) {
        BrowseContent.internalBinaryWrite(
          message.onResponseReceivedAction,
          writer.tag(10, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Browse = new Browse$Type();
  var BrowseContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.Content", [
        {
          no: 58173949,
          name: "singleColumnResultsRenderer",
          kind: "message",
          T: () => SingleColumnResultsRenderer,
        },
        {
          no: 153515154,
          name: "elementRenderer",
          kind: "message",
          T: () => ElementRenderer,
        },
        {
          no: 49399797,
          name: "sectionListRenderer",
          kind: "message",
          T: () => SectionListRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 58173949:
            message.singleColumnResultsRenderer =
              SingleColumnResultsRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.singleColumnResultsRenderer,
              );
            break;
          case 153515154:
            message.elementRenderer = ElementRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.elementRenderer,
            );
            break;
          case 49399797:
            message.sectionListRenderer =
              SectionListRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.sectionListRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.singleColumnResultsRenderer) {
        SingleColumnResultsRenderer.internalBinaryWrite(
          message.singleColumnResultsRenderer,
          writer.tag(58173949, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.elementRenderer) {
        ElementRenderer.internalBinaryWrite(
          message.elementRenderer,
          writer.tag(153515154, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.sectionListRenderer) {
        SectionListRenderer.internalBinaryWrite(
          message.sectionListRenderer,
          writer.tag(49399797, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var BrowseContent = new BrowseContent$Type();
  var SingleColumnResultsRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.SingleColumnResultsRenderer", [
        {
          no: 1,
          name: "tabs",
          kind: "message",
          repeat: 1,
          T: () => BrowseTabSupportedRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.tabs = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.tabs.push(
              BrowseTabSupportedRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.tabs.length; i++) {
        BrowseTabSupportedRenderer.internalBinaryWrite(
          message.tabs[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SingleColumnResultsRenderer = new SingleColumnResultsRenderer$Type();
  var BrowseTabSupportedRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.BrowseTabSupportedRenderer", [
        {
          no: 58174010,
          name: "tabRenderer",
          kind: "message",
          T: () => TabRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 58174010:
            message.tabRenderer = TabRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.tabRenderer,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.tabRenderer) {
        TabRenderer.internalBinaryWrite(
          message.tabRenderer,
          writer.tag(58174010, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var BrowseTabSupportedRenderer = new BrowseTabSupportedRenderer$Type();
  var TabRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.TabRenderer", [
        {
          no: 4,
          name: "content",
          kind: "message",
          T: () => BrowseContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.content = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.content,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.content) {
        BrowseContent.internalBinaryWrite(
          message.content,
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var TabRenderer = new TabRenderer$Type();
  var SectionListRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.SectionListRenderer", [
        {
          no: 1,
          name: "sectionListSupportedRenderers",
          kind: "message",
          repeat: 1,
          T: () => SectionListSupportedRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.sectionListSupportedRenderers = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.sectionListSupportedRenderers.push(
              SectionListSupportedRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.sectionListSupportedRenderers.length; i++) {
        SectionListSupportedRenderer.internalBinaryWrite(
          message.sectionListSupportedRenderers[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SectionListRenderer = new SectionListRenderer$Type();
  var SectionListSupportedRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.SectionListSupportedRenderer", [
        {
          no: 50195462,
          name: "itemSectionRenderer",
          kind: "message",
          T: () => ItemSectionRenderer,
        },
        {
          no: 51845067,
          name: "shelfRenderer",
          kind: "message",
          T: () => ShelfRenderer,
        },
        {
          no: 221496734,
          name: "musicDescriptionShelfRenderer",
          kind: "message",
          T: () => MusicDescriptionShelfRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 50195462:
            message.itemSectionRenderer =
              ItemSectionRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.itemSectionRenderer,
              );
            break;
          case 51845067:
            message.shelfRenderer = ShelfRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.shelfRenderer,
            );
            break;
          case 221496734:
            message.musicDescriptionShelfRenderer =
              MusicDescriptionShelfRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.musicDescriptionShelfRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.itemSectionRenderer) {
        ItemSectionRenderer.internalBinaryWrite(
          message.itemSectionRenderer,
          writer.tag(50195462, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.shelfRenderer) {
        ShelfRenderer.internalBinaryWrite(
          message.shelfRenderer,
          writer.tag(51845067, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.musicDescriptionShelfRenderer) {
        MusicDescriptionShelfRenderer.internalBinaryWrite(
          message.musicDescriptionShelfRenderer,
          writer.tag(221496734, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SectionListSupportedRenderer = new SectionListSupportedRenderer$Type();
  var ItemSectionRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.ItemSectionRenderer", [
        {
          no: 1,
          name: "richItemContents",
          kind: "message",
          repeat: 1,
          T: () => RichItemContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.richItemContents = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.richItemContents.push(
              RichItemContent.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.richItemContents.length; i++) {
        RichItemContent.internalBinaryWrite(
          message.richItemContents[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ItemSectionRenderer = new ItemSectionRenderer$Type();
  var RichItemContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.RichItemContent", [
        {
          no: 153515154,
          name: "videoWithContextRenderer",
          kind: "message",
          T: () => ElementRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 153515154:
            message.videoWithContextRenderer =
              ElementRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.videoWithContextRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videoWithContextRenderer) {
        ElementRenderer.internalBinaryWrite(
          message.videoWithContextRenderer,
          writer.tag(153515154, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var RichItemContent = new RichItemContent$Type();
  var ElementRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.ElementRenderer", [
        {
          no: 172660663,
          name: "videoRendererContent",
          kind: "message",
          T: () => VideoRendererContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 172660663:
            message.videoRendererContent =
              VideoRendererContent.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.videoRendererContent,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videoRendererContent) {
        VideoRendererContent.internalBinaryWrite(
          message.videoRendererContent,
          writer.tag(172660663, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ElementRenderer = new ElementRenderer$Type();
  var VideoRendererContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.VideoRendererContent", [
        {
          no: 1,
          name: "videoInfo",
          kind: "message",
          T: () => VideoInfo,
        },
        {
          no: 2,
          name: "renderInfo",
          kind: "message",
          T: () => RenderInfo,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.videoInfo = VideoInfo.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videoInfo,
            );
            break;
          case 2:
            message.renderInfo = RenderInfo.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.renderInfo,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videoInfo) {
        VideoInfo.internalBinaryWrite(
          message.videoInfo,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.renderInfo) {
        RenderInfo.internalBinaryWrite(
          message.renderInfo,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var VideoRendererContent = new VideoRendererContent$Type();
  var VideoInfo$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.VideoInfo", [
        {
          no: 168777401,
          name: "videoContext",
          kind: "message",
          T: () => VideoContext,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 168777401:
            message.videoContext = VideoContext.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videoContext,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videoContext) {
        VideoContext.internalBinaryWrite(
          message.videoContext,
          writer.tag(168777401, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var VideoInfo = new VideoInfo$Type();
  var VideoContext$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.VideoContext", [
        {
          no: 5,
          name: "videoContent",
          kind: "message",
          T: () => VideoContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 5:
            message.videoContent = VideoContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videoContent,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videoContent) {
        VideoContent.internalBinaryWrite(
          message.videoContent,
          writer.tag(5, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var VideoContext = new VideoContext$Type();
  var VideoContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.VideoContent", [
        {
          no: 465160965,
          name: "timedLyricsRender",
          kind: "message",
          T: () => TimedLyricsRender,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 465160965:
            message.timedLyricsRender = TimedLyricsRender.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.timedLyricsRender,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.timedLyricsRender) {
        TimedLyricsRender.internalBinaryWrite(
          message.timedLyricsRender,
          writer.tag(465160965, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var VideoContent = new VideoContent$Type();
  var TimedLyricsRender$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.TimedLyricsRender", [
        {
          no: 4,
          name: "timedLyricsContent",
          kind: "message",
          T: () => TimedLyricsContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.timedLyricsContent = TimedLyricsContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.timedLyricsContent,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.timedLyricsContent) {
        TimedLyricsContent.internalBinaryWrite(
          message.timedLyricsContent,
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var TimedLyricsRender = new TimedLyricsRender$Type();
  var TimedLyricsContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.TimedLyricsContent", [
        {
          no: 1,
          name: "runs",
          kind: "message",
          repeat: 1,
          T: () => Run,
        },
        {
          no: 2,
          name: "footerLabel",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.runs = [];
      message.footerLabel = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.runs.push(
              Run.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 2:
            message.footerLabel = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.runs.length; i++) {
        Run.internalBinaryWrite(
          message.runs[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.footerLabel !== "") {
        writer.tag(2, WireType.LengthDelimited).string(message.footerLabel);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var TimedLyricsContent = new TimedLyricsContent$Type();
  var RenderInfo$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.RenderInfo", [
        {
          no: 183314536,
          name: "layoutRender",
          kind: "message",
          T: () => LayoutRender,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 183314536:
            message.layoutRender = LayoutRender.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.layoutRender,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.layoutRender) {
        LayoutRender.internalBinaryWrite(
          message.layoutRender,
          writer.tag(183314536, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var RenderInfo = new RenderInfo$Type();
  var LayoutRender$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.LayoutRender", [
        {
          no: 1,
          name: "eml",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.eml = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.eml = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.eml !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.eml);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var LayoutRender = new LayoutRender$Type();
  var ShelfRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.ShelfRenderer", [
        {
          no: 5,
          name: "richSectionContent",
          kind: "message",
          T: () => RichSectionContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 5:
            message.richSectionContent = RichSectionContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.richSectionContent,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.richSectionContent) {
        RichSectionContent.internalBinaryWrite(
          message.richSectionContent,
          writer.tag(5, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ShelfRenderer = new ShelfRenderer$Type();
  var RichSectionContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.RichSectionContent", [
        {
          no: 51431404,
          name: "reelShelfRenderer",
          kind: "message",
          T: () => ReelShelfRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 51431404:
            message.reelShelfRenderer = ReelShelfRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.reelShelfRenderer,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.reelShelfRenderer) {
        ReelShelfRenderer.internalBinaryWrite(
          message.reelShelfRenderer,
          writer.tag(51431404, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var RichSectionContent = new RichSectionContent$Type();
  var ReelShelfRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.ReelShelfRenderer", [
        {
          no: 1,
          name: "richItemContents",
          kind: "message",
          repeat: 1,
          T: () => RichItemContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.richItemContents = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.richItemContents.push(
              RichItemContent.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.richItemContents.length; i++) {
        RichItemContent.internalBinaryWrite(
          message.richItemContents[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ReelShelfRenderer = new ReelShelfRenderer$Type();
  var MusicDescriptionShelfRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.browse.MusicDescriptionShelfRenderer", [
        {
          no: 3,
          name: "description",
          kind: "message",
          T: () => Label,
        },
        {
          no: 10,
          name: "footer",
          kind: "message",
          T: () => Label,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 3:
            message.description = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.description,
            );
            break;
          case 10:
            message.footer = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.footer,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.description) {
        Label.internalBinaryWrite(
          message.description,
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.footer) {
        Label.internalBinaryWrite(
          message.footer,
          writer.tag(10, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var MusicDescriptionShelfRenderer = new MusicDescriptionShelfRenderer$Type();
  var import_fast_text_encoding31 = __toESM(require_fast_text_encoding(), 1);
  var Next$Type = class extends MessageType {
    constructor() {
      super("youtube.response.next.Next", [
        {
          no: 7,
          name: "content",
          kind: "message",
          T: () => NextContent,
        },
        {
          no: 8,
          name: "onResponseReceivedAction",
          kind: "message",
          T: () => BrowseContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 7:
            message.content = NextContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.content,
            );
            break;
          case 8:
            message.onResponseReceivedAction = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.onResponseReceivedAction,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.content) {
        NextContent.internalBinaryWrite(
          message.content,
          writer.tag(7, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.onResponseReceivedAction) {
        BrowseContent.internalBinaryWrite(
          message.onResponseReceivedAction,
          writer.tag(8, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Next = new Next$Type();
  var NextContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.next.Content", [
        {
          no: 51779735,
          name: "nextResult",
          kind: "message",
          T: () => NextResult,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 51779735:
            message.nextResult = NextResult.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.nextResult,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.nextResult) {
        NextResult.internalBinaryWrite(
          message.nextResult,
          writer.tag(51779735, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var NextContent = new NextContent$Type();
  var NextResult$Type = class extends MessageType {
    constructor() {
      super("youtube.response.next.NextResult", [
        {
          no: 1,
          name: "content",
          kind: "message",
          T: () => BrowseContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.content = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.content,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.content) {
        BrowseContent.internalBinaryWrite(
          message.content,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var NextResult = new NextResult$Type();
  var import_fast_text_encoding32 = __toESM(require_fast_text_encoding(), 1);
  var Search$Type = class extends MessageType {
    constructor() {
      super("youtube.response.search.Search", [
        {
          no: 4,
          name: "content",
          kind: "message",
          T: () => BrowseContent,
        },
        {
          no: 7,
          name: "onResponseReceivedCommand",
          kind: "message",
          T: () => OnResponseReceivedCommand,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.content = BrowseContent.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.content,
            );
            break;
          case 7:
            message.onResponseReceivedCommand =
              OnResponseReceivedCommand.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.onResponseReceivedCommand,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.content) {
        BrowseContent.internalBinaryWrite(
          message.content,
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.onResponseReceivedCommand) {
        OnResponseReceivedCommand.internalBinaryWrite(
          message.onResponseReceivedCommand,
          writer.tag(7, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Search = new Search$Type();
  var OnResponseReceivedCommand$Type = class extends MessageType {
    constructor() {
      super("youtube.response.search.OnResponseReceivedCommand", [
        {
          no: 50195462,
          name: "itemSectionRenderer",
          kind: "message",
          T: () => ItemSectionRenderer,
        },
        {
          no: 49399797,
          name: "appendContinuationItemsAction",
          kind: "message",
          T: () => SectionListRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 50195462:
            message.itemSectionRenderer =
              ItemSectionRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.itemSectionRenderer,
              );
            break;
          case 49399797:
            message.appendContinuationItemsAction =
              SectionListRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.appendContinuationItemsAction,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.itemSectionRenderer) {
        ItemSectionRenderer.internalBinaryWrite(
          message.itemSectionRenderer,
          writer.tag(50195462, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.appendContinuationItemsAction) {
        SectionListRenderer.internalBinaryWrite(
          message.appendContinuationItemsAction,
          writer.tag(49399797, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var OnResponseReceivedCommand = new OnResponseReceivedCommand$Type();
  var import_fast_text_encoding33 = __toESM(require_fast_text_encoding(), 1);
  var Shorts$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.Shorts", [
        {
          no: 2,
          name: "entries",
          kind: "message",
          repeat: 2,
          T: () => Entry,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.entries = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 2:
            message.entries.push(
              Entry.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.entries.length; i++) {
        Entry.internalBinaryWrite(
          message.entries[i],
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Shorts = new Shorts$Type();
  var Entry$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.Entry", [
        {
          no: 1,
          name: "command",
          kind: "message",
          T: () => Command,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.command = Command.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.command,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.command) {
        Command.internalBinaryWrite(
          message.command,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Entry = new Entry$Type();
  var Command$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.Command", [
        {
          no: 139608561,
          name: "reelWatchEndpoint",
          kind: "message",
          T: () => ReelWatchEndpoint,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 139608561:
            message.reelWatchEndpoint = ReelWatchEndpoint.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.reelWatchEndpoint,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.reelWatchEndpoint) {
        ReelWatchEndpoint.internalBinaryWrite(
          message.reelWatchEndpoint,
          writer.tag(139608561, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Command = new Command$Type();
  var ReelWatchEndpoint$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.ReelWatchEndpoint", [
        {
          no: 8,
          name: "overlay",
          kind: "message",
          T: () => Overlay,
        },
        {
          no: 16,
          name: "adClientParams",
          kind: "message",
          T: () => AdClientParams,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 8:
            message.overlay = Overlay.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.overlay,
            );
            break;
          case 16:
            message.adClientParams = AdClientParams.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.adClientParams,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.overlay) {
        Overlay.internalBinaryWrite(
          message.overlay,
          writer.tag(8, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.adClientParams) {
        AdClientParams.internalBinaryWrite(
          message.adClientParams,
          writer.tag(16, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ReelWatchEndpoint = new ReelWatchEndpoint$Type();
  var AdClientParams$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.AdClientParams", [
        {
          no: 1,
          name: "isAd",
          kind: "scalar",
          T: 8,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.isAd = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.isAd = reader.bool();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.isAd !== false) {
        writer.tag(1, WireType.Varint).bool(message.isAd);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var AdClientParams = new AdClientParams$Type();
  var Overlay$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.Overlay", [
        {
          no: 139970731,
          name: "reelPlayerOverlayRenderer",
          kind: "message",
          T: () => ReelPlayerOverlayRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 139970731:
            message.reelPlayerOverlayRenderer =
              ReelPlayerOverlayRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.reelPlayerOverlayRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.reelPlayerOverlayRenderer) {
        ReelPlayerOverlayRenderer.internalBinaryWrite(
          message.reelPlayerOverlayRenderer,
          writer.tag(139970731, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Overlay = new Overlay$Type();
  var ReelPlayerOverlayRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.shorts.ReelPlayerOverlayRenderer", [
        {
          no: 12,
          name: "style",
          kind: "scalar",
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.style = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 12:
            message.style = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.style !== 0) {
        writer.tag(12, WireType.Varint).int32(message.style);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ReelPlayerOverlayRenderer = new ReelPlayerOverlayRenderer$Type();
  var import_fast_text_encoding34 = __toESM(require_fast_text_encoding(), 1);
  var Guide$Type = class extends MessageType {
    constructor() {
      super("youtube.response.guide.Guide", [
        {
          no: 4,
          name: "labelItems",
          kind: "message",
          repeat: 1,
          T: () => Item,
        },
        {
          no: 6,
          name: "iconItems",
          kind: "message",
          repeat: 1,
          T: () => Item,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.labelItems = [];
      message.iconItems = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.labelItems.push(
              Item.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 6:
            message.iconItems.push(
              Item.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.labelItems.length; i++) {
        Item.internalBinaryWrite(
          message.labelItems[i],
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.iconItems.length; i++) {
        Item.internalBinaryWrite(
          message.iconItems[i],
          writer.tag(6, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Guide = new Guide$Type();
  var Item$Type = class extends MessageType {
    constructor() {
      super("youtube.response.guide.Item", [
        {
          no: 117866661,
          name: "guideSectionRenderer",
          kind: "message",
          T: () => GuideSectionRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 117866661:
            message.guideSectionRenderer =
              GuideSectionRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.guideSectionRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.guideSectionRenderer) {
        GuideSectionRenderer.internalBinaryWrite(
          message.guideSectionRenderer,
          writer.tag(117866661, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Item = new Item$Type();
  var GuideSectionRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.guide.GuideSectionRenderer", [
        {
          no: 1,
          name: "rendererItems",
          kind: "message",
          repeat: 1,
          T: () => RendererItem,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.rendererItems = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.rendererItems.push(
              RendererItem.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.rendererItems.length; i++) {
        RendererItem.internalBinaryWrite(
          message.rendererItems[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var GuideSectionRenderer = new GuideSectionRenderer$Type();
  var RendererItem$Type = class extends MessageType {
    constructor() {
      super("youtube.response.guide.RendererItem", [
        {
          no: 318370163,
          name: "iconRender",
          kind: "message",
          T: () => GuideEntryRenderer,
        },
        {
          no: 117501096,
          name: "labelRender",
          kind: "message",
          T: () => GuideEntryRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 318370163:
            message.iconRender = GuideEntryRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.iconRender,
            );
            break;
          case 117501096:
            message.labelRender = GuideEntryRenderer.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.labelRender,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.iconRender) {
        GuideEntryRenderer.internalBinaryWrite(
          message.iconRender,
          writer.tag(318370163, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.labelRender) {
        GuideEntryRenderer.internalBinaryWrite(
          message.labelRender,
          writer.tag(117501096, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var RendererItem = new RendererItem$Type();
  var GuideEntryRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.guide.guideEntryRenderer", [
        {
          no: 1,
          name: "browseId",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.browseId = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.browseId = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.browseId !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.browseId);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var GuideEntryRenderer = new GuideEntryRenderer$Type();
  var import_fast_text_encoding35 = __toESM(require_fast_text_encoding(), 1);
  var Player$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.Player", [
        {
          no: 7,
          name: "adPlacements",
          kind: "message",
          repeat: 1,
          T: () => AdPlacement,
        },
        {
          no: 2,
          name: "playabilityStatus",
          kind: "message",
          T: () => PlayabilityStatus,
        },
        {
          no: 9,
          name: "playbackTracking",
          kind: "message",
          T: () => PlaybackTracking,
        },
        {
          no: 10,
          name: "captions",
          kind: "message",
          T: () => Captions,
        },
        {
          no: 68,
          name: "adSlots",
          kind: "message",
          repeat: 1,
          T: () => AdSlot,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.adPlacements = [];
      message.adSlots = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 7:
            message.adPlacements.push(
              AdPlacement.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 2:
            message.playabilityStatus = PlayabilityStatus.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.playabilityStatus,
            );
            break;
          case 9:
            message.playbackTracking = PlaybackTracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.playbackTracking,
            );
            break;
          case 10:
            message.captions = Captions.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.captions,
            );
            break;
          case 68:
            message.adSlots.push(
              AdSlot.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.adPlacements.length; i++) {
        AdPlacement.internalBinaryWrite(
          message.adPlacements[i],
          writer.tag(7, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.playabilityStatus) {
        PlayabilityStatus.internalBinaryWrite(
          message.playabilityStatus,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.playbackTracking) {
        PlaybackTracking.internalBinaryWrite(
          message.playbackTracking,
          writer.tag(9, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.captions) {
        Captions.internalBinaryWrite(
          message.captions,
          writer.tag(10, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.adSlots.length; i++) {
        AdSlot.internalBinaryWrite(
          message.adSlots[i],
          writer.tag(68, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Player = new Player$Type();
  var AdPlacement$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.AdPlacement", [
        {
          no: 84813246,
          name: "adPlacementRenderer",
          kind: "message",
          T: () => AdPlacementRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 84813246:
            message.adPlacementRenderer =
              AdPlacementRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.adPlacementRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.adPlacementRenderer) {
        AdPlacementRenderer.internalBinaryWrite(
          message.adPlacementRenderer,
          writer.tag(84813246, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var AdPlacement = new AdPlacement$Type();
  var AdPlacementRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.AdPlacementRenderer", [
        {
          no: 4,
          name: "params",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.params = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.params = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.params !== "") {
        writer.tag(4, WireType.LengthDelimited).string(message.params);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var AdPlacementRenderer = new AdPlacementRenderer$Type();
  var PlayabilityStatus$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.PlayabilityStatus", [
        {
          no: 21,
          name: "pictureInPictureRender",
          kind: "message",
          T: () => PictureInPictureSupportedRenderer,
        },
        {
          no: 11,
          name: "backgroundPlayerRender",
          kind: "message",
          T: () => BackgroundSupportedRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 21:
            message.pictureInPictureRender =
              PictureInPictureSupportedRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.pictureInPictureRender,
              );
            break;
          case 11:
            message.backgroundPlayerRender =
              BackgroundSupportedRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.backgroundPlayerRender,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.pictureInPictureRender) {
        PictureInPictureSupportedRenderer.internalBinaryWrite(
          message.pictureInPictureRender,
          writer.tag(21, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.backgroundPlayerRender) {
        BackgroundSupportedRenderer.internalBinaryWrite(
          message.backgroundPlayerRender,
          writer.tag(11, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var PlayabilityStatus = new PlayabilityStatus$Type();
  var PictureInPictureSupportedRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.PictureInPictureSupportedRenderer", [
        {
          no: 151635310,
          name: "pictureInPictureAbility",
          kind: "message",
          T: () => PictureInPictureAbility,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 151635310:
            message.pictureInPictureAbility =
              PictureInPictureAbility.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.pictureInPictureAbility,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.pictureInPictureAbility) {
        PictureInPictureAbility.internalBinaryWrite(
          message.pictureInPictureAbility,
          writer.tag(151635310, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var PictureInPictureSupportedRenderer =
    new PictureInPictureSupportedRenderer$Type();
  var BackgroundSupportedRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.BackgroundSupportedRenderer", [
        {
          no: 64657230,
          name: "backgroundAbility",
          kind: "message",
          T: () => BackgroundAbility,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 64657230:
            message.backgroundAbility = BackgroundAbility.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.backgroundAbility,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.backgroundAbility) {
        BackgroundAbility.internalBinaryWrite(
          message.backgroundAbility,
          writer.tag(64657230, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var BackgroundSupportedRenderer = new BackgroundSupportedRenderer$Type();
  var PictureInPictureAbility$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.PictureInPictureAbility", [
        {
          no: 1,
          name: "active",
          kind: "scalar",
          T: 8,
        },
        {
          no: 4,
          name: "f4",
          kind: "scalar",
          T: 5,
        },
        {
          no: 6,
          name: "f6",
          kind: "scalar",
          T: 5,
        },
        {
          no: 8,
          name: "f8",
          kind: "scalar",
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.active = false;
      message.f4 = 0;
      message.f6 = 0;
      message.f8 = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.active = reader.bool();
            break;
          case 4:
            message.f4 = reader.int32();
            break;
          case 6:
            message.f6 = reader.int32();
            break;
          case 8:
            message.f8 = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.active !== false) {
        writer.tag(1, WireType.Varint).bool(message.active);
      }
      if (message.f4 !== 0) {
        writer.tag(4, WireType.Varint).int32(message.f4);
      }
      if (message.f6 !== 0) {
        writer.tag(6, WireType.Varint).int32(message.f6);
      }
      if (message.f8 !== 0) {
        writer.tag(8, WireType.Varint).int32(message.f8);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var PictureInPictureAbility = new PictureInPictureAbility$Type();
  var BackgroundAbility$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.BackgroundAbility", [
        {
          no: 1,
          name: "active",
          kind: "scalar",
          T: 8,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.active = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.active = reader.bool();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.active !== false) {
        writer.tag(1, WireType.Varint).bool(message.active);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var BackgroundAbility = new BackgroundAbility$Type();
  var PlaybackTracking$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.PlaybackTracking", [
        {
          no: 1,
          name: "videostatsPlaybackUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 2,
          name: "videostatsDelayplayUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 3,
          name: "videostatsWatchtimeUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 4,
          name: "ptrackingUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 5,
          name: "qoeUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 13,
          name: "atrUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 15,
          name: "videostatsEngageUrl",
          kind: "message",
          T: () => Tracking,
        },
        {
          no: 18,
          name: "pageadViewthroughconversion",
          kind: "message",
          T: () => Tracking,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.videostatsPlaybackUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videostatsPlaybackUrl,
            );
            break;
          case 2:
            message.videostatsDelayplayUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videostatsDelayplayUrl,
            );
            break;
          case 3:
            message.videostatsWatchtimeUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videostatsWatchtimeUrl,
            );
            break;
          case 4:
            message.ptrackingUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.ptrackingUrl,
            );
            break;
          case 5:
            message.qoeUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.qoeUrl,
            );
            break;
          case 13:
            message.atrUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.atrUrl,
            );
            break;
          case 15:
            message.videostatsEngageUrl = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.videostatsEngageUrl,
            );
            break;
          case 18:
            message.pageadViewthroughconversion = Tracking.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.pageadViewthroughconversion,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.videostatsPlaybackUrl) {
        Tracking.internalBinaryWrite(
          message.videostatsPlaybackUrl,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.videostatsDelayplayUrl) {
        Tracking.internalBinaryWrite(
          message.videostatsDelayplayUrl,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.videostatsWatchtimeUrl) {
        Tracking.internalBinaryWrite(
          message.videostatsWatchtimeUrl,
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.ptrackingUrl) {
        Tracking.internalBinaryWrite(
          message.ptrackingUrl,
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.qoeUrl) {
        Tracking.internalBinaryWrite(
          message.qoeUrl,
          writer.tag(5, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.atrUrl) {
        Tracking.internalBinaryWrite(
          message.atrUrl,
          writer.tag(13, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.videostatsEngageUrl) {
        Tracking.internalBinaryWrite(
          message.videostatsEngageUrl,
          writer.tag(15, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.pageadViewthroughconversion) {
        Tracking.internalBinaryWrite(
          message.pageadViewthroughconversion,
          writer.tag(18, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var PlaybackTracking = new PlaybackTracking$Type();
  var Tracking$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.Tracking", [
        {
          no: 1,
          name: "baseUrl",
          kind: "scalar",
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.baseUrl = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.baseUrl = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.baseUrl !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.baseUrl);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Tracking = new Tracking$Type();
  var Captions$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.Captions", [
        {
          no: 51621377,
          name: "playerCaptionsTrackListRenderer",
          kind: "message",
          jsonName: "playerCaptionsTracklistRenderer",
          T: () => PlayerCaptionsTrackListRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 51621377:
            message.playerCaptionsTrackListRenderer =
              PlayerCaptionsTrackListRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.playerCaptionsTrackListRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.playerCaptionsTrackListRenderer) {
        PlayerCaptionsTrackListRenderer.internalBinaryWrite(
          message.playerCaptionsTrackListRenderer,
          writer.tag(51621377, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Captions = new Captions$Type();
  var PlayerCaptionsTrackListRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.PlayerCaptionsTrackListRenderer", [
        {
          no: 1,
          name: "captionTracks",
          kind: "message",
          repeat: 1,
          T: () => CaptionTrack,
        },
        {
          no: 2,
          name: "audioTracks",
          kind: "message",
          repeat: 1,
          T: () => AudioTrack,
        },
        {
          no: 3,
          name: "translationLanguages",
          kind: "message",
          repeat: 1,
          T: () => TranslationLanguage,
        },
        {
          no: 4,
          name: "defaultAudioTrackIndex",
          kind: "scalar",
          opt: true,
          T: 5,
        },
        {
          no: 6,
          name: "defaultCaptionTrackIndex",
          kind: "scalar",
          opt: true,
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.captionTracks = [];
      message.audioTracks = [];
      message.translationLanguages = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.captionTracks.push(
              CaptionTrack.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 2:
            message.audioTracks.push(
              AudioTrack.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 3:
            message.translationLanguages.push(
              TranslationLanguage.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
              ),
            );
            break;
          case 4:
            message.defaultAudioTrackIndex = reader.int32();
            break;
          case 6:
            message.defaultCaptionTrackIndex = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.captionTracks.length; i++) {
        CaptionTrack.internalBinaryWrite(
          message.captionTracks[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.audioTracks.length; i++) {
        AudioTrack.internalBinaryWrite(
          message.audioTracks[i],
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.translationLanguages.length; i++) {
        TranslationLanguage.internalBinaryWrite(
          message.translationLanguages[i],
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.defaultAudioTrackIndex !== undefined) {
        writer.tag(4, WireType.Varint).int32(message.defaultAudioTrackIndex);
      }
      if (message.defaultCaptionTrackIndex !== undefined) {
        writer.tag(6, WireType.Varint).int32(message.defaultCaptionTrackIndex);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var PlayerCaptionsTrackListRenderer =
    new PlayerCaptionsTrackListRenderer$Type();
  var CaptionTrack$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.CaptionTrack", [
        {
          no: 1,
          name: "baseUrl",
          kind: "scalar",
          T: 9,
        },
        {
          no: 2,
          name: "name",
          kind: "message",
          T: () => Label,
        },
        {
          no: 3,
          name: "vssId",
          kind: "scalar",
          T: 9,
        },
        {
          no: 4,
          name: "languageCode",
          kind: "scalar",
          T: 9,
        },
        {
          no: 5,
          name: "kind",
          kind: "scalar",
          opt: true,
          T: 9,
        },
        {
          no: 6,
          name: "rtl",
          kind: "scalar",
          opt: true,
          T: 8,
        },
        {
          no: 7,
          name: "isTranslatable",
          kind: "scalar",
          T: 8,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.baseUrl = "";
      message.vssId = "";
      message.languageCode = "";
      message.isTranslatable = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.baseUrl = reader.string();
            break;
          case 2:
            message.name = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.name,
            );
            break;
          case 3:
            message.vssId = reader.string();
            break;
          case 4:
            message.languageCode = reader.string();
            break;
          case 5:
            message.kind = reader.string();
            break;
          case 6:
            message.rtl = reader.bool();
            break;
          case 7:
            message.isTranslatable = reader.bool();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.baseUrl !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.baseUrl);
      }
      if (message.name) {
        Label.internalBinaryWrite(
          message.name,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.vssId !== "") {
        writer.tag(3, WireType.LengthDelimited).string(message.vssId);
      }
      if (message.languageCode !== "") {
        writer.tag(4, WireType.LengthDelimited).string(message.languageCode);
      }
      if (message.kind !== undefined) {
        writer.tag(5, WireType.LengthDelimited).string(message.kind);
      }
      if (message.rtl !== undefined) {
        writer.tag(6, WireType.Varint).bool(message.rtl);
      }
      if (message.isTranslatable !== false) {
        writer.tag(7, WireType.Varint).bool(message.isTranslatable);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var CaptionTrack = new CaptionTrack$Type();
  var AudioTrack$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.AudioTrack", [
        {
          no: 2,
          name: "captionTrackIndices",
          kind: "scalar",
          repeat: 2,
          T: 5,
        },
        {
          no: 3,
          name: "defaultCaptionTrackIndex",
          kind: "scalar",
          opt: true,
          T: 5,
        },
        {
          no: 4,
          name: "forcedCaptionTrackIndex",
          kind: "scalar",
          opt: true,
          T: 5,
        },
        {
          no: 5,
          name: "visibility",
          kind: "scalar",
          opt: true,
          T: 5,
        },
        {
          no: 6,
          name: "hasDefaultTrack",
          kind: "scalar",
          opt: true,
          T: 8,
        },
        {
          no: 7,
          name: "hasForcedTrack",
          kind: "scalar",
          opt: true,
          T: 8,
        },
        {
          no: 8,
          name: "audioTrackId",
          kind: "scalar",
          opt: true,
          T: 9,
        },
        {
          no: 11,
          name: "captionsInitialState",
          kind: "scalar",
          opt: true,
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.captionTrackIndices = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 2:
            if (wireType === WireType.LengthDelimited) {
              for (
                let packedEnd = reader.int32() + reader.pos;
                reader.pos < packedEnd;
              ) {
                message.captionTrackIndices.push(reader.int32());
              }
            } else {
              message.captionTrackIndices.push(reader.int32());
            }
            break;
          case 3:
            message.defaultCaptionTrackIndex = reader.int32();
            break;
          case 4:
            message.forcedCaptionTrackIndex = reader.int32();
            break;
          case 5:
            message.visibility = reader.int32();
            break;
          case 6:
            message.hasDefaultTrack = reader.bool();
            break;
          case 7:
            message.hasForcedTrack = reader.bool();
            break;
          case 8:
            message.audioTrackId = reader.string();
            break;
          case 11:
            message.captionsInitialState = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.captionTrackIndices.length; i++) {
        writer.tag(2, WireType.Varint).int32(message.captionTrackIndices[i]);
      }
      if (message.defaultCaptionTrackIndex !== undefined) {
        writer.tag(3, WireType.Varint).int32(message.defaultCaptionTrackIndex);
      }
      if (message.forcedCaptionTrackIndex !== undefined) {
        writer.tag(4, WireType.Varint).int32(message.forcedCaptionTrackIndex);
      }
      if (message.visibility !== undefined) {
        writer.tag(5, WireType.Varint).int32(message.visibility);
      }
      if (message.hasDefaultTrack !== undefined) {
        writer.tag(6, WireType.Varint).bool(message.hasDefaultTrack);
      }
      if (message.hasForcedTrack !== undefined) {
        writer.tag(7, WireType.Varint).bool(message.hasForcedTrack);
      }
      if (message.audioTrackId !== undefined) {
        writer.tag(8, WireType.LengthDelimited).string(message.audioTrackId);
      }
      if (message.captionsInitialState !== undefined) {
        writer.tag(11, WireType.Varint).int32(message.captionsInitialState);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var AudioTrack = new AudioTrack$Type();
  var TranslationLanguage$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.TranslationLanguage", [
        {
          no: 1,
          name: "languageCode",
          kind: "scalar",
          T: 9,
        },
        {
          no: 2,
          name: "languageName",
          kind: "message",
          T: () => Label,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.languageCode = "";
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.languageCode = reader.string();
            break;
          case 2:
            message.languageName = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.languageName,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.languageCode !== "") {
        writer.tag(1, WireType.LengthDelimited).string(message.languageCode);
      }
      if (message.languageName) {
        Label.internalBinaryWrite(
          message.languageName,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var TranslationLanguage = new TranslationLanguage$Type();
  var AdSlot$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.AdSlot", [
        {
          no: 424701016,
          name: "render",
          kind: "message",
          T: () => AdSlot_Render,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 424701016:
            message.render = AdSlot_Render.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.render,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.render) {
        AdSlot_Render.internalBinaryWrite(
          message.render,
          writer.tag(424701016, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var AdSlot = new AdSlot$Type();
  var AdSlot_Render$Type = class extends MessageType {
    constructor() {
      super("youtube.response.player.AdSlot.Render", []);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      return target ?? this.create();
    }
    internalBinaryWrite(message, writer, { writeUnknownFields }) {
      if (writeUnknownFields !== false) {
        (writeUnknownFields == true
          ? UnknownFieldHandler.onWrite
          : writeUnknownFields)(this.typeName, message, writer);
      }
      return writer;
    }
  };
  var AdSlot_Render = new AdSlot_Render$Type();
  var import_fast_text_encoding36 = __toESM(require_fast_text_encoding(), 1);
  var Setting$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.Setting", [
        {
          no: 6,
          name: "settingItems",
          kind: "message",
          repeat: 1,
          T: () => SettingItem,
        },
        {
          no: 7,
          name: "CollectionItems",
          kind: "message",
          jsonName: "CollectionItems",
          repeat: 1,
          T: () => SettingItem,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.settingItems = [];
      message.collectionItems = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 6:
            message.settingItems.push(
              SettingItem.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 7:
            message.collectionItems.push(
              SettingItem.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.settingItems.length; i++) {
        SettingItem.internalBinaryWrite(
          message.settingItems[i],
          writer.tag(6, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.collectionItems.length; i++) {
        SettingItem.internalBinaryWrite(
          message.collectionItems[i],
          writer.tag(7, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Setting = new Setting$Type();
  var SettingItem$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SettingItem", [
        {
          no: 88478200,
          name: "backgroundPlayBackSettingRenderer",
          kind: "message",
          T: () => BackgroundPlayBackSettingRenderer,
        },
        {
          no: 66930374,
          name: "settingCategoryCollectionRenderer",
          kind: "message",
          T: () => SettingCategoryCollectionRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 88478200:
            message.backgroundPlayBackSettingRenderer =
              BackgroundPlayBackSettingRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.backgroundPlayBackSettingRenderer,
              );
            break;
          case 66930374:
            message.settingCategoryCollectionRenderer =
              SettingCategoryCollectionRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.settingCategoryCollectionRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.backgroundPlayBackSettingRenderer) {
        BackgroundPlayBackSettingRenderer.internalBinaryWrite(
          message.backgroundPlayBackSettingRenderer,
          writer.tag(88478200, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.settingCategoryCollectionRenderer) {
        SettingCategoryCollectionRenderer.internalBinaryWrite(
          message.settingCategoryCollectionRenderer,
          writer.tag(66930374, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SettingItem = new SettingItem$Type();
  var BackgroundPlayBackSettingRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.BackgroundPlayBackSettingRenderer", [
        {
          no: 1,
          name: "name",
          kind: "message",
          T: () => Label,
        },
        {
          no: 2,
          name: "backgroundPlayback",
          kind: "scalar",
          T: 8,
        },
        {
          no: 3,
          name: "download",
          kind: "scalar",
          T: 8,
        },
        {
          no: 5,
          name: "trackingParams",
          kind: "scalar",
          T: 12,
        },
        {
          no: 9,
          name: "downloadQualitySelection",
          kind: "scalar",
          T: 8,
        },
        {
          no: 10,
          name: "smartDownload",
          kind: "scalar",
          T: 8,
        },
        {
          no: 14,
          name: "icon",
          kind: "message",
          T: () => Icon,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.backgroundPlayback = false;
      message.download = false;
      message.trackingParams = new Uint8Array(0);
      message.downloadQualitySelection = false;
      message.smartDownload = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.name = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.name,
            );
            break;
          case 2:
            message.backgroundPlayback = reader.bool();
            break;
          case 3:
            message.download = reader.bool();
            break;
          case 5:
            message.trackingParams = reader.bytes();
            break;
          case 9:
            message.downloadQualitySelection = reader.bool();
            break;
          case 10:
            message.smartDownload = reader.bool();
            break;
          case 14:
            message.icon = Icon.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.icon,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.name) {
        Label.internalBinaryWrite(
          message.name,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.backgroundPlayback !== false) {
        writer.tag(2, WireType.Varint).bool(message.backgroundPlayback);
      }
      if (message.download !== false) {
        writer.tag(3, WireType.Varint).bool(message.download);
      }
      if (message.trackingParams.length) {
        writer.tag(5, WireType.LengthDelimited).bytes(message.trackingParams);
      }
      if (message.downloadQualitySelection !== false) {
        writer.tag(9, WireType.Varint).bool(message.downloadQualitySelection);
      }
      if (message.smartDownload !== false) {
        writer.tag(10, WireType.Varint).bool(message.smartDownload);
      }
      if (message.icon) {
        Icon.internalBinaryWrite(
          message.icon,
          writer.tag(14, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var BackgroundPlayBackSettingRenderer =
    new BackgroundPlayBackSettingRenderer$Type();
  var SettingCategoryCollectionRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SettingCategoryCollectionRenderer", [
        {
          no: 2,
          name: "name",
          kind: "message",
          T: () => Label,
        },
        {
          no: 3,
          name: "subSettings",
          kind: "message",
          repeat: 1,
          T: () => SubSetting,
        },
        {
          no: 4,
          name: "categoryId",
          kind: "scalar",
          T: 5,
        },
        {
          no: 5,
          name: "icon",
          kind: "message",
          T: () => Icon,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.subSettings = [];
      message.categoryId = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 2:
            message.name = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.name,
            );
            break;
          case 3:
            message.subSettings.push(
              SubSetting.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          case 4:
            message.categoryId = reader.int32();
            break;
          case 5:
            message.icon = Icon.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.icon,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.name) {
        Label.internalBinaryWrite(
          message.name,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      for (let i = 0; i < message.subSettings.length; i++) {
        SubSetting.internalBinaryWrite(
          message.subSettings[i],
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.categoryId !== 0) {
        writer.tag(4, WireType.Varint).int32(message.categoryId);
      }
      if (message.icon) {
        Icon.internalBinaryWrite(
          message.icon,
          writer.tag(5, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SettingCategoryCollectionRenderer =
    new SettingCategoryCollectionRenderer$Type();
  var Icon$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.Icon", [
        {
          no: 1,
          name: "iconType",
          kind: "scalar",
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.iconType = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.iconType = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.iconType !== 0) {
        writer.tag(1, WireType.Varint).int32(message.iconType);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Icon = new Icon$Type();
  var SubSetting$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SubSetting", [
        {
          no: 61331416,
          name: "settingBooleanRenderer",
          kind: "message",
          T: () => SettingBooleanRenderer,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 61331416:
            message.settingBooleanRenderer =
              SettingBooleanRenderer.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.settingBooleanRenderer,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.settingBooleanRenderer) {
        SettingBooleanRenderer.internalBinaryWrite(
          message.settingBooleanRenderer,
          writer.tag(61331416, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SubSetting = new SubSetting$Type();
  var SettingBooleanRenderer$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SettingBooleanRenderer", [
        {
          no: 2,
          name: "title",
          kind: "message",
          T: () => Label,
        },
        {
          no: 3,
          name: "description",
          kind: "message",
          T: () => Label,
        },
        {
          no: 5,
          name: "enableServiceEndpoint",
          kind: "message",
          T: () => ServiceEndpoint,
        },
        {
          no: 6,
          name: "disableServiceEndpoint",
          kind: "message",
          T: () => ServiceEndpoint,
        },
        {
          no: 15,
          name: "itemId",
          kind: "scalar",
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.itemId = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 2:
            message.title = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.title,
            );
            break;
          case 3:
            message.description = Label.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.description,
            );
            break;
          case 5:
            message.enableServiceEndpoint = ServiceEndpoint.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.enableServiceEndpoint,
            );
            break;
          case 6:
            message.disableServiceEndpoint = ServiceEndpoint.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.disableServiceEndpoint,
            );
            break;
          case 15:
            message.itemId = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.title) {
        Label.internalBinaryWrite(
          message.title,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.description) {
        Label.internalBinaryWrite(
          message.description,
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.enableServiceEndpoint) {
        ServiceEndpoint.internalBinaryWrite(
          message.enableServiceEndpoint,
          writer.tag(5, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.disableServiceEndpoint) {
        ServiceEndpoint.internalBinaryWrite(
          message.disableServiceEndpoint,
          writer.tag(6, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.itemId !== 0) {
        writer.tag(15, WireType.Varint).int32(message.itemId);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SettingBooleanRenderer = new SettingBooleanRenderer$Type();
  var ServiceEndpoint$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.ServiceEndpoint", [
        {
          no: 81212182,
          name: "setClientSettingEndpoint",
          kind: "message",
          T: () => SetClientSettingEndpoint,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 81212182:
            message.setClientSettingEndpoint =
              SetClientSettingEndpoint.internalBinaryRead(
                reader,
                reader.uint32(),
                options,
                message.setClientSettingEndpoint,
              );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.setClientSettingEndpoint) {
        SetClientSettingEndpoint.internalBinaryWrite(
          message.setClientSettingEndpoint,
          writer.tag(81212182, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ServiceEndpoint = new ServiceEndpoint$Type();
  var SetClientSettingEndpoint$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SetClientSettingEndpoint", [
        {
          no: 1,
          name: "settingData",
          kind: "message",
          T: () => SettingData,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.settingData = SettingData.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.settingData,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.settingData) {
        SettingData.internalBinaryWrite(
          message.settingData,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SetClientSettingEndpoint = new SetClientSettingEndpoint$Type();
  var SettingData$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.SettingData", [
        {
          no: 1,
          name: "clientSettingEnum",
          kind: "message",
          T: () => ClientSettingEnum,
        },
        {
          no: 3,
          name: "boolValue",
          kind: "scalar",
          T: 8,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.boolValue = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.clientSettingEnum = ClientSettingEnum.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.clientSettingEnum,
            );
            break;
          case 3:
            message.boolValue = reader.bool();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.clientSettingEnum) {
        ClientSettingEnum.internalBinaryWrite(
          message.clientSettingEnum,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.boolValue !== false) {
        writer.tag(3, WireType.Varint).bool(message.boolValue);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var SettingData = new SettingData$Type();
  var ClientSettingEnum$Type = class extends MessageType {
    constructor() {
      super("youtube.response.setting.ClientSettingEnum", [
        {
          no: 1,
          name: "item",
          kind: "scalar",
          T: 5,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.item = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.item = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.item !== 0) {
        writer.tag(1, WireType.Varint).int32(message.item);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ClientSettingEnum = new ClientSettingEnum$Type();
  var import_fast_text_encoding37 = __toESM(require_fast_text_encoding(), 1);
  var Watch$Type = class extends MessageType {
    constructor() {
      super("youtube.response.watch.Watch", [
        {
          no: 1,
          name: "contents",
          kind: "message",
          repeat: 1,
          T: () => WatchContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.contents = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.contents.push(
              WatchContent.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.contents.length; i++) {
        WatchContent.internalBinaryWrite(
          message.contents[i],
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Watch = new Watch$Type();
  var WatchContent$Type = class extends MessageType {
    constructor() {
      super("youtube.response.watch.Content", [
        {
          no: 2,
          name: "player",
          kind: "message",
          T: () => Player,
        },
        {
          no: 3,
          name: "next",
          kind: "message",
          T: () => Next,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 2:
            message.player = Player.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.player,
            );
            break;
          case 3:
            message.next = Next.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.next,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.player) {
        Player.internalBinaryWrite(
          message.player,
          writer.tag(2, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.next) {
        Next.internalBinaryWrite(
          message.next,
          writer.tag(3, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var WatchContent = new WatchContent$Type();
  var import_fast_text_encoding38 = __toESM(require_fast_text_encoding(), 1);
  var Config$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.Config", [
        {
          no: 1,
          name: "response_context",
          kind: "message",
          T: () => ConfigResponseContext,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.responseContext = ConfigResponseContext.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.responseContext,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.responseContext) {
        ConfigResponseContext.internalBinaryWrite(
          message.responseContext,
          writer.tag(1, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var Config = new Config$Type();
  var ConfigResponseContext$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.ResponseContext", [
        {
          no: 16,
          name: "globalConfigGroup",
          kind: "message",
          T: () => GlobalConfigGroup,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 16:
            message.globalConfigGroup = GlobalConfigGroup.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.globalConfigGroup,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.globalConfigGroup) {
        GlobalConfigGroup.internalBinaryWrite(
          message.globalConfigGroup,
          writer.tag(16, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var ConfigResponseContext = new ConfigResponseContext$Type();
  var GlobalConfigGroup$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.GlobalConfigGroup", [
        {
          no: 6,
          name: "coldConfigGroup",
          kind: "message",
          T: () => ColdConfigGroup,
        },
        {
          no: 7,
          name: "hotConfigGroup",
          kind: "message",
          T: () => HotConfigGroup,
        },
        {
          no: 4,
          name: "hot_hash_data",
          kind: "scalar",
          opt: true,
          T: 9,
        },
        {
          no: 5,
          name: "cold_hash_data",
          kind: "scalar",
          opt: true,
          T: 9,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 6:
            message.coldConfigGroup = ColdConfigGroup.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.coldConfigGroup,
            );
            break;
          case 7:
            message.hotConfigGroup = HotConfigGroup.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.hotConfigGroup,
            );
            break;
          case 4:
            message.hotHashData = reader.string();
            break;
          case 5:
            message.coldHashData = reader.string();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.coldConfigGroup) {
        ColdConfigGroup.internalBinaryWrite(
          message.coldConfigGroup,
          writer.tag(6, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.hotConfigGroup) {
        HotConfigGroup.internalBinaryWrite(
          message.hotConfigGroup,
          writer.tag(7, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      if (message.hotHashData !== undefined) {
        writer.tag(4, WireType.LengthDelimited).string(message.hotHashData);
      }
      if (message.coldHashData !== undefined) {
        writer.tag(5, WireType.LengthDelimited).string(message.coldHashData);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var GlobalConfigGroup = new GlobalConfigGroup$Type();
  var ColdConfigGroup$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.ColdConfigGroup", []);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      return target ?? this.create();
    }
    internalBinaryWrite(message, writer, { writeUnknownFields }) {
      if (writeUnknownFields !== false) {
        (writeUnknownFields == true
          ? UnknownFieldHandler.onWrite
          : writeUnknownFields)(this.typeName, message, writer);
      }
      return writer;
    }
  };
  var ColdConfigGroup = new ColdConfigGroup$Type();
  var HotConfigGroup$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.HotConfigGroup", [
        {
          no: 138536474,
          name: "mediaHotConfig",
          kind: "message",
          T: () => MediaHotConfig,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 138536474:
            message.mediaHotConfig = MediaHotConfig.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.mediaHotConfig,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.mediaHotConfig) {
        MediaHotConfig.internalBinaryWrite(
          message.mediaHotConfig,
          writer.tag(138536474, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var HotConfigGroup = new HotConfigGroup$Type();
  var MediaHotConfig$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.MediaHotConfig", [
        {
          no: 146311580,
          name: "onesieHotConfig",
          kind: "message",
          T: () => OnesieHotConfig,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 146311580:
            message.onesieHotConfig = OnesieHotConfig.internalBinaryRead(
              reader,
              reader.uint32(),
              options,
              message.onesieHotConfig,
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.onesieHotConfig) {
        OnesieHotConfig.internalBinaryWrite(
          message.onesieHotConfig,
          writer.tag(146311580, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var MediaHotConfig = new MediaHotConfig$Type();
  var OnesieHotConfig$Type = class extends MessageType {
    constructor() {
      super("youtube.response.config.OnesieHotConfig", [
        {
          no: 1,
          name: "clientKey",
          kind: "scalar",
          T: 12,
        },
        {
          no: 2,
          name: "encryptKey",
          kind: "scalar",
          T: 12,
        },
        {
          no: 3,
          name: "keyExpiresInSeconds",
          kind: "scalar",
          T: 3,
        },
        {
          no: 30,
          name: "useHotConfigToCreateOnesieRequest",
          kind: "scalar",
          T: 8,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.clientKey = new Uint8Array(0);
      message.encryptKey = new Uint8Array(0);
      message.keyExpiresInSeconds = "0";
      message.useHotConfigToCreateOnesieRequest = false;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.clientKey = reader.bytes();
            break;
          case 2:
            message.encryptKey = reader.bytes();
            break;
          case 3:
            message.keyExpiresInSeconds = reader.int64().toString();
            break;
          case 30:
            message.useHotConfigToCreateOnesieRequest = reader.bool();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.clientKey.length) {
        writer.tag(1, WireType.LengthDelimited).bytes(message.clientKey);
      }
      if (message.encryptKey.length) {
        writer.tag(2, WireType.LengthDelimited).bytes(message.encryptKey);
      }
      if (message.keyExpiresInSeconds !== "0") {
        writer.tag(3, WireType.Varint).int64(message.keyExpiresInSeconds);
      }
      if (message.useHotConfigToCreateOnesieRequest !== false) {
        writer
          .tag(30, WireType.Varint)
          .bool(message.useHotConfigToCreateOnesieRequest);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var OnesieHotConfig = new OnesieHotConfig$Type();
  var import_fast_text_encoding39 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding40 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding41 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding42 = __toESM(require_fast_text_encoding(), 1);
  // youtube.ump.encrypted.*: encrypted Onesie (UMP) response parts
  var CompressionAlgorithm = ((n) => {
    n[(n.NONE = 0)] = "NONE";
    n[(n.GZIP = 1)] = "GZIP";
    n[(n.BROTLI = 2)] = "BROTLI";
    return n;
  })(CompressionAlgorithm || {});
  var EncryptedInnertubeResponsePart$Type = class extends MessageType {
    constructor() {
      super("youtube.ump.encrypted.EncryptedInnertubeResponsePart", [
        {
          no: 1,
          name: "encryptedContent",
          kind: "scalar",
          T: 12,
        },
        {
          no: 2,
          name: "hmac",
          kind: "scalar",
          T: 12,
        },
        {
          no: 3,
          name: "iv",
          kind: "scalar",
          T: 12,
        },
        {
          no: 4,
          name: "compressionAlgorithm",
          kind: "enum",
          T: () => [
            "youtube.ump.encrypted.CompressionAlgorithm",
            CompressionAlgorithm,
          ],
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.encryptedContent = new Uint8Array(0);
      message.hmac = new Uint8Array(0);
      message.iv = new Uint8Array(0);
      message.compressionAlgorithm = 0;
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 1:
            message.encryptedContent = reader.bytes();
            break;
          case 2:
            message.hmac = reader.bytes();
            break;
          case 3:
            message.iv = reader.bytes();
            break;
          case 4:
            message.compressionAlgorithm = reader.int32();
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      if (message.encryptedContent.length) {
        writer.tag(1, WireType.LengthDelimited).bytes(message.encryptedContent);
      }
      if (message.hmac.length) {
        writer.tag(2, WireType.LengthDelimited).bytes(message.hmac);
      }
      if (message.iv.length) {
        writer.tag(3, WireType.LengthDelimited).bytes(message.iv);
      }
      if (message.compressionAlgorithm !== 0) {
        writer.tag(4, WireType.Varint).int32(message.compressionAlgorithm);
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var EncryptedInnertubeResponsePart =
    new EncryptedInnertubeResponsePart$Type();
  var import_fast_text_encoding43 = __toESM(require_fast_text_encoding(), 1);
  var OnesieInnertubeResponse$Type = class extends MessageType {
    constructor() {
      super("youtube.ump.encrypted.OnesieInnertubeResponse", [
        {
          no: 4,
          name: "contents",
          kind: "message",
          repeat: 1,
          T: () => WatchContent,
        },
      ]);
    }
    create(value) {
      let message = globalThis.Object.create(this.messagePrototype);
      message.contents = [];
      if (value !== undefined) {
        reflectionMergePartial(this, message, value);
      }
      return message;
    }
    internalBinaryRead(reader, length, options, target) {
      let message = target ?? this.create();
      let end = reader.pos + length;
      while (reader.pos < end) {
        let [fieldNo, wireType] = reader.tag();
        switch (fieldNo) {
          case 4:
            message.contents.push(
              WatchContent.internalBinaryRead(reader, reader.uint32(), options),
            );
            break;
          default:
            let onUnknown = options.readUnknownField;
            if (onUnknown === "throw") {
              throw new globalThis.Error(
                `Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`,
              );
            }
            let skippedData = reader.skip(wireType);
            if (onUnknown !== false) {
              (onUnknown === true ? UnknownFieldHandler.onRead : onUnknown)(
                this.typeName,
                message,
                fieldNo,
                wireType,
                skippedData,
              );
            }
        }
      }
      return message;
    }
    internalBinaryWrite(message, writer, options) {
      for (let i = 0; i < message.contents.length; i++) {
        WatchContent.internalBinaryWrite(
          message.contents[i],
          writer.tag(4, WireType.LengthDelimited).fork(),
          options,
        ).join();
      }
      let u = options.writeUnknownFields;
      if (u !== false) {
        (u == true ? UnknownFieldHandler.onWrite : u)(
          this.typeName,
          message,
          writer,
        );
      }
      return writer;
    }
  };
  var OnesieInnertubeResponse = new OnesieInnertubeResponse$Type();
  // ---- app: response handlers ----
  function removePlayerAds(player) {
    if (player.adPlacements?.length) {
      player.adPlacements.length = 0;
    }
    if (player.adSlots?.length) {
      player.adSlots.length = 0;
    }
    delete player?.playbackTracking?.pageadViewthroughconversion;
  }
  function enableBackgroundAndPip({ playabilityStatus }) {
    playabilityStatus.pictureInPictureRender =
      PictureInPictureSupportedRenderer.create({
        pictureInPictureAbility: {
          active: true,
          f4: 0,
          f6: 0,
          f8: 1,
        },
      });
    playabilityStatus.backgroundPlayerRender =
      BackgroundSupportedRenderer.create({
        backgroundAbility: {
          active: true,
        },
      });
  }
  // Depth-first walk over a decoded message. Calls visit(node) for each object that has `key`;
  // stops as soon as visit returns true.
  function findObjectsWithKey(root, key, visit) {
    let stack = root != null && typeof root === "object" ? [root] : [];
    while (stack.length) {
      let node = stack.pop();
      for (let nodeKey of Object.keys(node)) {
        if (nodeKey === key && visit(node)) {
          return;
        }
        if (node[nodeKey] != null && typeof node[nodeKey] === "object") {
          stack.push(node[nodeKey]);
        }
      }
    }
  }
  var TRANSLATION_LANGUAGES = {
    de: "Deutsch",
    ru: "Русский",
    fr: "Français",
    fil: "Filipino",
    ko: "한국어",
    ja: "日本語",
    en: "English",
    vi: "Tiếng Việt",
    "zh-Hant": "中文（繁體）",
    "zh-Hans": "中文（简体）",
    und: "@VirgilClyne",
  };
  function addTranslatedCaptions(player, languageCode) {
    if (languageCode !== "off") {
      findObjectsWithKey(player, "captionTracks", (captionsRenderer) => {
        let captionTracks = captionsRenderer.captionTracks;
        let audioTracks = captionsRenderer.audioTracks;
        if (Array.isArray(captionTracks)) {
          let languagePriority = {
            [languageCode]: 2,
            en: 1,
          };
          let bestPriority = -1;
          let bestTrackIndex = 0;
          for (
            let trackIndex = 0;
            trackIndex < captionTracks.length;
            trackIndex++
          ) {
            let captionTrack = captionTracks[trackIndex];
            let priority = languagePriority[captionTrack.languageCode];
            if (priority && priority > bestPriority) {
              bestPriority = priority;
              bestTrackIndex = trackIndex;
            }
            captionTrack.isTranslatable = true;
          }
          if (bestPriority !== 2) {
            let translatedTrack = CaptionTrack.create({
              baseUrl: `${captionTracks[bestTrackIndex].baseUrl}&tlang=${languageCode}`,
              name: {
                runs: [
                  {
                    text: `@Enhance (${languageCode})`,
                  },
                ],
              },
              vssId: `.${languageCode}`,
              languageCode,
            });
            captionTracks.push(translatedTrack);
          }
          if (Array.isArray(audioTracks)) {
            let defaultTrackIndex =
              bestPriority === 2 ? bestTrackIndex : captionTracks.length - 1;
            for (let audioTrack of audioTracks) {
              if (
                !audioTrack.captionTrackIndices?.includes(defaultTrackIndex)
              ) {
                audioTrack.captionTrackIndices.push(defaultTrackIndex);
              }
              audioTrack.defaultCaptionTrackIndex = defaultTrackIndex;
              audioTrack.captionsInitialState = 3;
            }
          }
        }
        captionsRenderer.translationLanguages = Object.entries(
          TRANSLATION_LANGUAGES,
        ).map(([languageCode, text]) =>
          TranslationLanguage.create({
            languageCode,
            languageName: {
              runs: [
                {
                  text,
                },
              ],
            },
          }),
        );
        return true;
      });
    }
  }
  function patchPlayer(player, captionLang) {
    removePlayerAds(player);
    enableBackgroundAndPip(player);
    addTranslatedCaptions(player, captionLang);
  }
  // Sunday search for the ASCII bytes "pagead" (ad tracking URLs) in raw protobuf bytes.
  // Payloads under 1000 bytes are never ads.
  function containsPageadMarker(data) {
    if (data.length < 1000) {
      return false;
    }
    let pattern = [112, 97, 103, 101, 97, 100];
    let dataLength = data.length;
    let patternLength = pattern.length;
    let shiftTable = new Int32Array(256).fill(patternLength + 1);
    for (let i = 0; i < patternLength; i++) {
      shiftTable[pattern[i]] = patternLength - i;
    }
    let offset = 0;
    while (offset <= dataLength - patternLength) {
      if (
        data[offset] === pattern[0] &&
        data[offset + 1] === pattern[1] &&
        data[offset + 2] === pattern[2] &&
        data[offset + 3] === pattern[3] &&
        data[offset + 4] === pattern[4] &&
        data[offset + 5] === pattern[5]
      ) {
        return true;
      }
      offset += shiftTable[data[offset + patternLength]] || patternLength + 1;
    }
    return false;
  }
  function hasPageadUnknownField(message) {
    if (message) {
      return (
        UnknownFieldHandler.list(message)?.some((field) =>
          containsPageadMarker(field.data),
        ) ?? false
      );
    }
    return false;
  }
  function isAdByFieldNo(unknownField, adCache) {
    let fieldNo = unknownField.no;
    if (adCache.whiteNo.includes(fieldNo)) {
      return false;
    }
    if (adCache.blackNo.includes(fieldNo)) {
      return true;
    }
    let isAd = containsPageadMarker(unknownField.data);
    if (isAd) {
      adCache.blackNo.push(fieldNo);
    } else {
      adCache.whiteNo.push(fieldNo);
    }
    adCache.dirty = true;
    return isAd;
  }
  function isAdByElementLayout(item, adCache) {
    let isAd = false;
    findObjectsWithKey(item, "renderInfo", (node) => {
      let eml = node.renderInfo?.layoutRender?.eml?.split("|")?.[0] ?? "";
      if (adCache.whiteEml.includes(eml)) {
        isAd = false;
      } else if (
        adCache.blackEml.includes(eml) ||
        /shorts(?!_pivot_item)/.test(eml)
      ) {
        isAd = true;
      } else {
        let videoContent = node?.videoInfo?.videoContext?.videoContent;
        if (videoContent) {
          isAd = hasPageadUnknownField(videoContent);
          if (isAd) {
            adCache.blackEml.push(eml);
          } else {
            adCache.whiteEml.push(eml);
          }
          adCache.dirty = true;
        }
      }
      return true;
    });
    return isAd;
  }
  // Feed items carry ads in unknown protobuf fields. Verdicts are cached per field number
  // (whiteNo/blackNo) or per element layout name (whiteEml/blackEml) and persisted via saveAdCache.
  function isAdItem(item, adCache) {
    let firstUnknownField = UnknownFieldHandler.list(item)[0];
    if (firstUnknownField) {
      return isAdByFieldNo(firstUnknownField, adCache);
    }
    return isAdByElementLayout(item, adCache);
  }
  function removeFeedAds(response, adCache) {
    let changed = false;
    findObjectsWithKey(response, "richItemContents", (node) => {
      let richItemContents = node.richItemContents;
      if (!Array.isArray(richItemContents)) {
        return false;
      }
      for (let i = richItemContents.length - 1; i >= 0; i--) {
        if (isAdItem(richItemContents[i], adCache)) {
          richItemContents.splice(i, 1);
          changed = true;
        }
      }
    });
    return changed;
  }
  function handleFeed(response, { state }) {
    return {
      bodyChanged: removeFeedAds(response, state.adCache),
      stateChanged: state.adCache.dirty,
    };
  }
  function handlePlayer(player, { params }) {
    patchPlayer(player, params.captionLang);
    return {
      bodyChanged: true,
      stateChanged: false,
    };
  }
  function handleShorts(shorts) {
    let changed = false;
    let entryCount = shorts.entries?.length ?? 0;
    for (let i = entryCount - 1; i >= 0; i--) {
      if (shorts.entries[i].command?.reelWatchEndpoint?.adClientParams?.isAd) {
        shorts.entries.splice(i, 1);
        changed = true;
      }
    }
    return {
      bodyChanged: changed,
      stateChanged: false,
    };
  }
  function handleGuide(guide, { params }) {
    let blockedBrowseIds = ["SPunlimited"];
    if (params.blockUpload) {
      blockedBrowseIds.push("FEuploads");
    }
    if (params.blockImmersive) {
      blockedBrowseIds.push("FEmusic_immersive");
    }
    if (params.blockShorts) {
      blockedBrowseIds.push("FEshorts");
    }
    let changed = false;
    findObjectsWithKey(guide, "rendererItems", (section) => {
      for (let i = section.rendererItems.length - 1; i >= 0; i--) {
        let browseId =
          section.rendererItems[i]?.iconRender?.browseId ??
          section.rendererItems[i]?.labelRender?.browseId;
        if (browseId && blockedBrowseIds.includes(browseId)) {
          section.rendererItems.splice(i, 1);
          changed = true;
        }
      }
    });
    return {
      bodyChanged: changed,
      stateChanged: false,
    };
  }
  // Adds a background-play toggle (client setting item 151) to settings category 10135 and
  // a BackgroundPlayBackSettingRenderer item that enables background play and downloads.
  function handleSetting(setting) {
    findObjectsWithKey(setting.settingItems, "categoryId", (category) => {
      if (category.categoryId === 10135) {
        category.subSettings.push(
          SubSetting.create({
            settingBooleanRenderer: {
              itemId: 0,
              enableServiceEndpoint: {
                setClientSettingEndpoint: {
                  settingData: {
                    clientSettingEnum: {
                      item: 151,
                    },
                    boolValue: true,
                  },
                },
              },
              disableServiceEndpoint: {
                setClientSettingEndpoint: {
                  settingData: {
                    clientSettingEnum: {
                      item: 151,
                    },
                    boolValue: false,
                  },
                },
              },
            },
          }),
        );
      }
    });
    setting.settingItems.push(
      SettingItem.create({
        backgroundPlayBackSettingRenderer: {
          backgroundPlayback: true,
          download: true,
          downloadQualitySelection: true,
          smartDownload: true,
          icon: {
            iconType: 1093,
          },
        },
      }),
    );
    return {
      bodyChanged: true,
      stateChanged: false,
    };
  }
  function handleWatch(watch, { params, state }) {
    for (let content of watch.contents) {
      if (content.player) {
        patchPlayer(content.player, params.captionLang);
      }
      if (content.next) {
        removeFeedAds(content.next, state.adCache);
      }
    }
    return {
      bodyChanged: watch.contents.length > 0,
      stateChanged: state.adCache.dirty,
    };
  }
  // Stores the Onesie client/encrypt keys from the hot config per platform (YouTube / YouTube Music)
  // in persistent storage under StorageKey.config.
  function handleConfig(config, { state, platformKey }) {
    let onesieHotConfig =
      config.responseContext?.globalConfigGroup?.hotConfigGroup?.mediaHotConfig
        ?.onesieHotConfig;
    if (!onesieHotConfig) {
      return {
        bodyChanged: false,
        stateChanged: false,
      };
    }
    let clientKeyBytes = onesieHotConfig.clientKey;
    let encryptKeyBytes = onesieHotConfig.encryptKey;
    if (!clientKeyBytes?.length || !encryptKeyBytes?.length) {
      console.log("异常：hotConfig 未包含完整的 onesie key");
      return {
        bodyChanged: false,
        stateChanged: false,
      };
    }
    let clientKey = base64encode(clientKeyBytes);
    let encryptKey = base64encode(encryptKeyBytes);
    let savedKeys = state.config[platformKey];
    if (
      savedKeys?.clientKey === clientKey &&
      savedKeys?.encryptKey === encryptKey
    ) {
      return {
        bodyChanged: false,
        stateChanged: false,
      };
    }
    state.config[platformKey] = {
      clientKey,
      encryptKey,
    };
    return {
      bodyChanged: false,
      stateChanged: true,
    };
  }
  // InnerTube endpoint path fragment -> message type and handler. First match wins.
  var ROUTES = [
    {
      path: "browse",
      msgType: Browse,
      handler: handleFeed,
    },
    {
      path: "next",
      msgType: Next,
      handler: handleFeed,
    },
    {
      path: "player",
      msgType: Player,
      handler: handlePlayer,
    },
    {
      path: "search",
      msgType: Search,
      handler: handleFeed,
    },
    {
      path: "reel_watch_sequence",
      msgType: Shorts,
      handler: handleShorts,
    },
    {
      path: "guide",
      msgType: Guide,
      handler: handleGuide,
    },
    {
      path: "get_setting",
      msgType: Setting,
      handler: handleSetting,
    },
    {
      path: "get_watch",
      msgType: Watch,
      handler: handleWatch,
    },
    {
      path: "config",
      msgType: Config,
      handler: handleConfig,
    },
    {
      path: "log_event",
      msgType: Config,
      handler: handleConfig,
    },
  ];
  function processResponse(input) {
    let route = ROUTES.find((candidate) => input.url.includes(candidate.path));
    if (!route) {
      return null;
    }
    if (input.bodyBytes == null) {
      return {
        action: "exit",
        state: input.state,
        changed: false,
      };
    }
    let message = route.msgType.fromBinary(input.bodyBytes);
    let { bodyChanged, stateChanged } = route.handler(message, {
      params: input.params,
      state: input.state,
      platformKey: input.platformKey,
    });
    return {
      action: bodyChanged ? "body" : "exit",
      bodyBytes: bodyChanged ? route.msgType.toBinary(message) : undefined,
      state: input.state,
      changed: stateChanged,
    };
  }
  var import_fast_text_encoding44 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding45 = __toESM(require_fast_text_encoding(), 1);
  // ---- app: proxy client environment (Surge / Loon / Quantumult X) ----
  var _Env = class {
    _times = new Map();
    name;
    isDebug;
    className;
    request;
    response;
    constructor(name, className, options) {
      this.name = name ?? "";
      this.isDebug = options?.debug ?? false;
      if (name) {
        this.debug(`${name} Start`);
      }
      this.className = className ?? "";
      this.init();
    }
    static getInstance(name, options) {
      let platform = "Surge";
      if (typeof $loon !== "undefined") {
        platform = "Loon";
      } else if (typeof $task !== "undefined") {
        platform = "QuanX";
      }
      if (!_Env.instances[platform]) {
        _Env.instances[platform] = _Env.classNames[platform](
          name,
          platform,
          options,
        );
      }
      return _Env.instances[platform];
    }
    createProxy(target) {
      return new Proxy(target, {
        get: this.getFn,
        set: this.setFn,
      });
    }
    getFn(target, key, receiver) {
      return target[key];
    }
    setFn(target, key, value, receiver) {
      target[key] = value;
      return true;
    }
    getJSON(key, fallback = {}) {
      let raw = this.getVal(key);
      if (raw) {
        return JSON.parse(raw);
      }
      return fallback;
    }
    setJSON(value, key) {
      this.setVal(JSON.stringify(value), key);
    }
    msg(title = this.name, subtitle = "", body = "", openUrl) {}
    debug(message) {
      if (this.isDebug) {
        if (typeof message === "object") {
          message = JSON.stringify(message);
        }
        console.log(message);
      }
    }
    log(message) {
      if (typeof message === "object") {
        message = JSON.stringify(message);
      }
      console.log(message);
    }
    timeStart(label) {
      this._times.set(label, Date.now());
    }
    timeEnd(label) {
      if (this._times.has(label)) {
        let startedAt = this._times.get(label) ?? 0;
        let elapsed = Date.now() - startedAt;
        this.debug(`${label}: ${elapsed}ms`);
        this._times.delete(label);
      } else {
        this.debug(`Timer with label ${label} does not exist.`);
      }
    }
    exit() {
      $done({});
    }
    reject() {
      $done();
    }
    decodeParams(defaults) {
      return defaults;
    }
  };
  var Env = _Env;
  __publicField(Env, "instances", {});
  __publicField(Env, "classNames", {
    QuanX: (name, platform, options) => new QuanXEnv(name, platform, options),
    Surge: (name, platform, options) => new SurgeEnv(name, platform, options),
    Loon: (name, platform, options) => new LoonEnv(name, platform, options),
  });
  var _SurgeEnv = class extends Env {
    getFn(target, key, receiver) {
      let mappedKey = _SurgeEnv.clientAdapter[key] || key;
      return super.getFn(target, mappedKey, receiver);
    }
    setFn(target, key, value, receiver) {
      let mappedKey = _SurgeEnv.clientAdapter[key] || key;
      return super.setFn(target, mappedKey, value, receiver);
    }
    init() {
      try {
        this.request = this.createProxy($request);
        this.response = this.createProxy($response);
      } catch (error) {
        this.debug(error.toString());
      }
    }
    getVal(key) {
      return $persistentStore.read(key);
    }
    setVal(value, key) {
      $persistentStore.write(value, key);
    }
    msg(title = this.name, subtitle = "", body = "", openUrl) {
      let options = {};
      if (openUrl) {
        options = {
          action: {
            "open-url": openUrl,
          },
        };
      }
      $notification.post(title, subtitle, body, options);
    }
    async fetch(request) {
      return await new Promise((resolve, reject) => {
        let { method, body, bodyBytes, ...rest } = request;
        let requestBody = bodyBytes ?? body;
        let isBinary = requestBody instanceof Uint8Array;
        $httpClient[method.toLowerCase()](
          {
            ...rest,
            body: requestBody,
            "binary-mode": isBinary,
          },
          (error, response, responseBody) => {
            if (error) {
              reject(error);
            }
            let bodyKey = isBinary ? "bodyBytes" : "body";
            resolve({
              status: response.status ?? response.statusCode,
              headers: response.headers,
              [bodyKey]: responseBody,
            });
          },
        );
      });
    }
    done(result) {
      let response = result.response ?? result;
      if (response.bodyBytes) {
        response.body = response.bodyBytes;
        delete response.bodyBytes;
      }
      $done(
        result.response
          ? {
              response,
            }
          : response,
      );
    }
    decodeParams(defaults) {
      if (typeof $argument === "string" && !$argument.includes("{{{")) {
        Object.assign(defaults, JSON.parse($argument));
      }
      return defaults;
    }
  };
  var SurgeEnv = _SurgeEnv;
  __publicField(SurgeEnv, "clientAdapter", {
    bodyBytes: "body",
  });
  var _QuanXEnv = class extends Env {
    static transferBodyBytes(body, targetType) {
      if (body instanceof ArrayBuffer) {
        if (targetType === "Uint8Array") {
          return new Uint8Array(body);
        }
        return body;
      }
      if (body instanceof Uint8Array && targetType === "ArrayBuffer") {
        return body.buffer.slice(
          body.byteOffset,
          body.byteLength + body.byteOffset,
        );
      }
      return body;
    }
    init() {
      try {
        this.request = this.createProxy($request);
        this.response = this.createProxy($response);
      } catch (error) {
        this.debug(error.toString());
      }
    }
    getFn(target, key, receiver) {
      let mappedKey = _QuanXEnv.clientAdapter[key] || key;
      let value = super.getFn(target, mappedKey, receiver);
      if (key === "bodyBytes") {
        value = _QuanXEnv.transferBodyBytes(value, "Uint8Array");
      }
      return value;
    }
    setFn(target, key, value, receiver) {
      let mappedKey = _QuanXEnv.clientAdapter[key] || key;
      let mappedValue = value;
      if (key === "bodyBytes") {
        mappedValue = _QuanXEnv.transferBodyBytes(mappedValue, "Uint8Array");
      }
      return super.setFn(target, mappedKey, mappedValue, receiver);
    }
    getVal(key) {
      return $prefs.valueForKey(key);
    }
    setVal(value, key) {
      $prefs.setValueForKey(value, key);
    }
    msg(title = this.name, subtitle = "", body = "", openUrl) {
      $notify(title, subtitle, body, {
        "open-url": openUrl ?? "",
      });
    }
    async fetch(request) {
      return await new Promise((resolve) => {
        let quanxRequest = {
          url: "",
          method: "GET",
        };
        for (let [key, value] of Object.entries(request)) {
          switch (key) {
            case "id":
              quanxRequest.sessionIndex = value;
              break;
            case "bodyBytes":
              quanxRequest.bodyBytes = _QuanXEnv.transferBodyBytes(
                value,
                "ArrayBuffer",
              );
              break;
            default:
              quanxRequest[key] = value;
          }
        }
        if (request.bodyBytes) {
          delete quanxRequest.body;
        }
        $task.fetch(quanxRequest).then((quanxResponse) => {
          let response = {
            status: 200,
            headers: {},
          };
          for (let [responseKey, responseValue] of Object.entries(
            quanxResponse,
          )) {
            switch (responseKey) {
              case "sessionIndex":
                response.id = responseValue;
                break;
              case "bodyBytes":
                response.bodyBytes = _QuanXEnv.transferBodyBytes(
                  responseValue,
                  "Uint8Array",
                );
                break;
              case "statusCode":
                response.status = responseValue;
                break;
              default:
                response[responseKey] = responseValue;
            }
          }
          resolve(response);
        });
      });
    }
    done(result) {
      let response = result.response ?? result;
      let quanxResponse = {};
      for (let [key, value] of Object.entries(response)) {
        switch (key) {
          case "status":
            quanxResponse.status = `HTTP/1.1 ${value}`;
            break;
          case "bodyBytes":
            quanxResponse.bodyBytes = _QuanXEnv.transferBodyBytes(
              value,
              "ArrayBuffer",
            );
            break;
          default:
            quanxResponse[key] = value;
        }
      }
      $done(quanxResponse);
    }
  };
  var QuanXEnv = _QuanXEnv;
  __publicField(QuanXEnv, "clientAdapter", {
    id: "sessionIndex",
    status: "statusCode",
  });
  var LoonEnv = class extends SurgeEnv {
    decodeParams(defaults) {
      if (typeof $argument !== "undefined") {
        for (let key of Object.keys(defaults)) {
          let value = $argument?.[key];
          if (value !== undefined) {
            defaults[key] = value;
          }
        }
      }
      return defaults;
    }
  };
  var import_fast_text_encoding46 = __toESM(require_fast_text_encoding(), 1);
  // ---- app: entry ----
  var StorageKey = {
    config: "YouTubeConfig",
    advertiseInfo: "YouTubeAdvertiseInfo",
  };
  var PlatformKey = {
    music: "youtubeMusic",
    video: "youtube",
  };
  var env = Env.getInstance("YouTube");
  function isYouTubeMusic() {
    return (
      env.request.headers["user-agent"] ?? env.request.headers["User-Agent"]
    ).includes("music");
  }
  function getPlatformKey() {
    if (isYouTubeMusic()) {
      return PlatformKey.music;
    }
    return PlatformKey.video;
  }
  var import_fast_text_encoding47 = __toESM(require_fast_text_encoding(), 1);
  function getParams() {
    return env.decodeParams({
      captionLang: "off",
      blockUpload: true,
      blockImmersive: true,
      blockShorts: false,
    });
  }
  var import_fast_text_encoding48 = __toESM(require_fast_text_encoding(), 1);
  var AD_CACHE_VERSION = "1.0";
  function createAdCache() {
    return {
      whiteNo: [],
      blackNo: [],
      whiteEml: [],
      blackEml: ["inline_injection_entrypoint_layout.eml"],
      dirty: false,
    };
  }
  function loadAdCache() {
    let stored = env.getJSON(StorageKey.advertiseInfo);
    if (stored?.version !== AD_CACHE_VERSION) {
      return createAdCache();
    }
    return {
      whiteNo: stored.whiteNo,
      blackNo: stored.blackNo,
      whiteEml: stored.whiteEml,
      blackEml: stored.blackEml,
      dirty: false,
    };
  }
  function saveAdCache(adCache) {
    if (!adCache.dirty) {
      return;
    }
    let { whiteNo, blackNo, whiteEml, blackEml } = adCache;
    let stored = {
      version: AD_CACHE_VERSION,
      whiteNo,
      blackNo,
      whiteEml,
      blackEml,
    };
    env.setJSON(stored, StorageKey.advertiseInfo);
  }
  var import_fast_text_encoding49 = __toESM(require_fast_text_encoding(), 1);
  function loadKeyConfig() {
    return env.getJSON(StorageKey.config) ?? {};
  }
  function saveKeyConfig(config) {
    env.debug(`saveKeyConfig: ${JSON.stringify(config)}`);
    env.setJSON(config, StorageKey.config);
  }
  function main() {
    let state = {
      adCache: loadAdCache(),
      config: loadKeyConfig(),
    };
    let result = processResponse({
      url: env.request.url,
      bodyBytes: env.response.bodyBytes,
      state,
      params: getParams(),
      platformKey: getPlatformKey(),
    });
    if (result == null) {
      env.msg("YouTube Enhance", "脚本需要更新", "外部资源 -> 全部更新");
      env.exit();
      return;
    }
    if (result.changed) {
      saveAdCache(result.state.adCache);
      saveKeyConfig(result.state.config);
    }
    if (result.action === "body" && result.bodyBytes) {
      env.done({
        bodyBytes: result.bodyBytes,
      });
    } else {
      env.exit();
    }
  }
  try {
    main();
  } catch (error) {
    console.log(String(error));
    env.exit();
  }
})();
