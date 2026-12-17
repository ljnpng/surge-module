// Deobfuscated from Maasea/sgmodule Script/Youtube/youtube.request.js (esbuild bundle, build 2026/7/12 22:44:32).
// Identifiers were renamed by hand; logic, strings and property names are unchanged.
(() => {
  // ---- esbuild runtime helpers ----
  var Object_create = Object.create;
  var Object_defineProperty = Object.defineProperty;
  var Object_getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var Object_getOwnPropertyNames = Object.getOwnPropertyNames;
  var Object_getPrototypeOf = Object.getPrototypeOf;
  var hasOwnProperty = Object.prototype.hasOwnProperty;
  var __defNormalProp = (n, e, t) => {
    if (e in n) {
      return Object_defineProperty(n, e, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: t,
      });
    }
    return (n[e] = t);
  };
  var __commonJS = (n, e) => () => {
    if (!e) {
      n(
        (e = {
          exports: {},
        }).exports,
        e,
      );
    }
    return e.exports;
  };
  var __copyProps = (n, e, t, r) => {
    if ((e && typeof e === "object") || typeof e === "function") {
      for (let i of Object_getOwnPropertyNames(e)) {
        if (!hasOwnProperty.call(n, i) && i !== t) {
          Object_defineProperty(n, i, {
            get: () => e[i],
            enumerable:
              !(r = Object_getOwnPropertyDescriptor(e, i)) || r.enumerable,
          });
        }
      }
    }
    return n;
  };
  var __toESM = (n, e, t) => {
    t = n != null ? Object_create(Object_getPrototypeOf(n)) : {};
    return __copyProps(
      e || !n || !n.__esModule
        ? Object_defineProperty(t, "default", {
            value: n,
            enumerable: true,
          })
        : t,
      n,
    );
  };
  var __publicField = (n, e, t) => {
    __defNormalProp(n, typeof e !== "symbol" ? `${e}` : e, t);
    return t;
  };

  // ---- fast-text-encoding (TextEncoder/TextDecoder polyfill) ----
  var require_fast_text_encoding = __commonJS((exports) => {
    "use strict";

    ((n) => {
      function e() {}
      function t() {}
      const toString = {}.toString;
      const s = toString.call(n.SharedArrayBuffer);
      const o = toString();
      const n_Uint8Array = n.Uint8Array;
      const u = n_Uint8Array || Array;
      let c = n_Uint8Array ? ArrayBuffer : u;
      const d = c.isView || ((w) => w && "length" in w);
      const I = toString.call(c.prototype);
      c = t.prototype;
      const n_TextEncoder = n.TextEncoder;
      const m = new (n_Uint8Array ? Uint16Array : u)(32);
      e.prototype.decode = function (w) {
        if (!d(w)) {
          var U = toString.call(w);
          if (U !== I && U !== s && U !== o) {
            throw TypeError(
              "Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'",
            );
          }
          w = n_Uint8Array ? new u(w) : w || [];
        }
        let x = (U = "");
        let B;
        let T;
        let A = 0;
        let J = 0;
        let K;
        let V = 0;
        let L = -1;
        for (let p = 0, k = w.length | 0, G = (k - 32) | 0; p < k; ) {
          for (
            B = p <= G ? 32 : (k - p) | 0;
            V < B;
            p = (p + 1) | 0, V = (V + 1) | 0
          ) {
            T = w[p] & 255;
            switch (T >> 4) {
              case 15:
                K = w[(p = (p + 1) | 0)] & 255;
                if (K >> 6 !== 2 || T > 247) {
                  p = (p - 1) | 0;
                  break;
                }
                A = ((T & 7) << 6) | (K & 63);
                J = 5;
                T = 256;
              case 14:
                K = w[(p = (p + 1) | 0)] & 255;
                A <<= 6;
                A |= ((T & 15) << 6) | (K & 63);
                J = K >> 6 === 2 ? (J + 4) | 0 : 24;
                T = (T + 256) & 768;
              case 13:
              case 12:
                K = w[(p = (p + 1) | 0)] & 255;
                A <<= 6;
                A |= ((T & 31) << 6) | (K & 63);
                J = (J + 7) | 0;
                if (p < k && K >> 6 === 2 && A >> J && A < 1114112) {
                  T = A;
                  A = (A - 65536) | 0;
                  if (A >= 0) {
                    L = ((A >> 10) + 55296) | 0;
                    T = ((A & 1023) + 56320) | 0;
                    if (V < 31) {
                      m[V] = L;
                      V = (V + 1) | 0;
                      L = -1;
                    } else {
                      K = L;
                      L = T;
                      T = K;
                    }
                  }
                } else {
                  T >>= 8;
                  p = (p - T - 1) | 0;
                  T = 65533;
                }
                A = J = 0;
                B = p <= G ? 32 : (k - p) | 0;
              default:
                m[V] = T;
                continue;
              case 11:
              case 10:
              case 9:
              case 8:
            }
            m[V] = 65533;
          }
          x += String.fromCharCode(
            m[0],
            m[1],
            m[2],
            m[3],
            m[4],
            m[5],
            m[6],
            m[7],
            m[8],
            m[9],
            m[10],
            m[11],
            m[12],
            m[13],
            m[14],
            m[15],
            m[16],
            m[17],
            m[18],
            m[19],
            m[20],
            m[21],
            m[22],
            m[23],
            m[24],
            m[25],
            m[26],
            m[27],
            m[28],
            m[29],
            m[30],
            m[31],
          );
          if (V < 32) {
            x = x.slice(0, (V - 32) | 0);
          }
          if (p < k) {
            m[0] = L;
            V = ~L >>> 31;
            L = -1;
            if (x.length < U.length) {
              continue;
            }
          } else {
            if (L !== -1) {
              x += String.fromCharCode(L);
            }
          }
          U += x;
          x = "";
        }
        return U;
      };
      c.encode = function (w) {
        w = w === undefined ? "" : `${w}`;
        const U = w.length | 0;
        let x = new u(((U << 1) + 8) | 0);
        let p;
        let k = 0;
        let G = !n_Uint8Array;
        for (p = 0; p < U; p = (p + 1) | 0, k = (k + 1) | 0) {
          let B = w.charCodeAt(p) | 0;
          if (B <= 127) {
            x[k] = B;
          } else {
            if (B <= 2047) {
              x[k] = 192 | (B >> 6);
            } else {
              e: {
                if (B >= 55296) {
                  if (B <= 56319) {
                    var T = w.charCodeAt((p = (p + 1) | 0)) | 0;
                    if (T >= 56320 && T <= 57343) {
                      B = ((B << 10) + T - 56613888) | 0;
                      if (B > 65535) {
                        x[k] = 240 | (B >> 18);
                        x[(k = (k + 1) | 0)] = 128 | ((B >> 12) & 63);
                        x[(k = (k + 1) | 0)] = 128 | ((B >> 6) & 63);
                        x[(k = (k + 1) | 0)] = 128 | (B & 63);
                        continue;
                      }
                      break e;
                    }
                    B = 65533;
                  } else {
                    if (B <= 57343) {
                      B = 65533;
                    }
                  }
                }
                if (!G && p << 1 < k && p << 1 < ((k - 7) | 0)) {
                  G = true;
                  T = new u(3 * U);
                  T.set(x);
                  x = T;
                }
              }
              x[k] = 224 | (B >> 12);
              x[(k = (k + 1) | 0)] = 128 | ((B >> 6) & 63);
            }
            x[(k = (k + 1) | 0)] = 128 | (B & 63);
          }
        }
        if (n_Uint8Array) {
          return x.subarray(0, k);
        }
        return x.slice(0, k);
      };
      if (!n_TextEncoder) {
        n.TextDecoder = e;
        n.TextEncoder = t;
      }
    })(
      `${undefined}` == typeof global
        ? `${undefined}` == typeof globalThis
          ? exports
          : globalThis
        : global,
    );
  });
  var import_fast_text_encoding = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding2 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding3 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding4 = __toESM(require_fast_text_encoding());

  // ---- @protobuf-ts/runtime (upstream names; see github.com/timostamm/protobuf-ts) ----
  function typeofJsonValue(n) {
    let e = typeof n;
    if (e == "object") {
      if (Array.isArray(n)) {
        return "array";
      }
      if (n === null) {
        return "null";
      }
    }
    return e;
  }
  function isJsonObject(n) {
    return n !== null && typeof n === "object" && !Array.isArray(n);
  }
  var import_fast_text_encoding5 = __toESM(require_fast_text_encoding());
  var base64EncodeTable =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(
      "",
    );
  var base64DecodeTable = [];
  for (let n = 0; n < base64EncodeTable.length; n++) {
    base64DecodeTable[base64EncodeTable[n].charCodeAt(0)] = n;
  }
  base64DecodeTable["-".charCodeAt(0)] = base64EncodeTable.indexOf("+");
  base64DecodeTable["_".charCodeAt(0)] = base64EncodeTable.indexOf("/");
  function base64decode(n) {
    let e = (n.length * 3) / 4;
    if (n[n.length - 2] == "=") {
      e -= 2;
    } else if (n[n.length - 1] == "=") {
      e -= 1;
    }
    let t = new Uint8Array(e);
    let r = 0;
    let i = 0;
    let s;
    let o = 0;
    for (let a = 0; a < n.length; a++) {
      s = base64DecodeTable[n.charCodeAt(a)];
      if (s === undefined) {
        switch (n[a]) {
          case "=":
            i = 0;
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
      switch (i) {
        case 0:
          o = s;
          i = 1;
          break;
        case 1:
          t[r++] = (o << 2) | ((s & 48) >> 4);
          o = s;
          i = 2;
          break;
        case 2:
          t[r++] = ((o & 15) << 4) | ((s & 60) >> 2);
          o = s;
          i = 3;
          break;
        case 3:
          t[r++] = ((o & 3) << 6) | s;
          i = 0;
          break;
      }
    }
    if (i == 1) {
      throw Error("invalid base64 string.");
    }
    return t.subarray(0, r);
  }
  function base64encode(n) {
    let e = "";
    let t = 0;
    let r;
    let i = 0;
    for (let s = 0; s < n.length; s++) {
      r = n[s];
      switch (t) {
        case 0:
          e += base64EncodeTable[r >> 2];
          i = (r & 3) << 4;
          t = 1;
          break;
        case 1:
          e += base64EncodeTable[i | (r >> 4)];
          i = (r & 15) << 2;
          t = 2;
          break;
        case 2:
          e += base64EncodeTable[i | (r >> 6)];
          e += base64EncodeTable[r & 63];
          t = 0;
          break;
      }
    }
    if (t) {
      e += base64EncodeTable[i];
      e += "=";
      if (t == 1) {
        e += "=";
      }
    }
    return e;
  }
  var import_fast_text_encoding6 = __toESM(require_fast_text_encoding());
  var UnknownFieldHandler;
  ((n) => {
    n.symbol = Symbol.for("protobuf-ts/unknown");
    n.onRead = (t, r, no, wireType, data) => {
      (e(r) ? r[n.symbol] : (r[n.symbol] = [])).push({
        no,
        wireType,
        data,
      });
    };
    n.onWrite = (t, r, i) => {
      for (let { no, wireType, data } of n.list(r)) {
        i.tag(no, wireType).raw(data);
      }
    };
    n.list = (t, r) => {
      if (e(t)) {
        let i = t[n.symbol];
        if (r) {
          return i.filter((s) => s.no == r);
        }
        return i;
      }
      return [];
    };
    n.last = (t, r) => n.list(t, r).slice(-1)[0];
    let e = (t) => t && Array.isArray(t[n.symbol]);
  })(UnknownFieldHandler || (UnknownFieldHandler = {}));
  var WireType;
  ((n) => {
    n[(n.Varint = 0)] = "Varint";
    n[(n.Bit64 = 1)] = "Bit64";
    n[(n.LengthDelimited = 2)] = "LengthDelimited";
    n[(n.StartGroup = 3)] = "StartGroup";
    n[(n.EndGroup = 4)] = "EndGroup";
    n[(n.Bit32 = 5)] = "Bit32";
  })(WireType || (WireType = {}));
  var import_fast_text_encoding7 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding8 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding9 = __toESM(require_fast_text_encoding());
  function varint64read() {
    let n = 0;
    let e = 0;
    for (let r = 0; r < 28; r += 7) {
      let i = this.buf[this.pos++];
      n |= (i & 127) << r;
      if (!(i & 128)) {
        this.assertBounds();
        return [n, e];
      }
    }
    let t = this.buf[this.pos++];
    n |= (t & 15) << 28;
    e = (t & 112) >> 4;
    if (!(t & 128)) {
      this.assertBounds();
      return [n, e];
    }
    for (let r = 3; r <= 31; r += 7) {
      let i = this.buf[this.pos++];
      e |= (i & 127) << r;
      if (!(i & 128)) {
        this.assertBounds();
        return [n, e];
      }
    }
    throw new Error("invalid varint");
  }
  function varint64write(n, e, buf) {
    for (let s = 0; s < 28; s = s + 7) {
      let o = n >>> s;
      let a = !(!(o >>> 7) && e == 0);
      let u = (a ? o | 128 : o) & 255;
      buf.push(u);
      if (!a) {
        return;
      }
    }
    let r = ((n >>> 28) & 15) | ((e & 7) << 4);
    let i = !!(e >> 3);
    buf.push((i ? r | 128 : r) & 255);
    if (i) {
      for (let s = 3; s < 31; s = s + 7) {
        let o = e >>> s;
        let a = !!(o >>> 7);
        let u = (a ? o | 128 : o) & 255;
        buf.push(u);
        if (!a) {
          return;
        }
      }
      buf.push((e >>> 31) & 1);
    }
  }
  var TWO_PWR_32_DBL = (1 << 16) * (1 << 16);
  function int64fromString(n) {
    let e = n[0] == "-";
    if (e) {
      n = n.slice(1);
    }
    let t = 1000000;
    let r = 0;
    let i = 0;
    function s(o, a) {
      let u = Number(n.slice(o, a));
      i *= t;
      r = r * t + u;
      if (r >= TWO_PWR_32_DBL) {
        i = i + ((r / TWO_PWR_32_DBL) | 0);
        r = r % TWO_PWR_32_DBL;
      }
    }
    s(-24, -18);
    s(-18, -12);
    s(-12, -6);
    s(-6);
    return [e, r, i];
  }
  function int64toString(n, e) {
    if (e >>> 0 <= 2097151) {
      return `${TWO_PWR_32_DBL * e + (n >>> 0)}`;
    }
    let t = n & 16777215;
    let r = (((n >>> 24) | (e << 8)) >>> 0) & 16777215;
    let i = (e >> 16) & 65535;
    let s = t + r * 6777216 + i * 6710656;
    let o = r + i * 8147497;
    let a = i * 2;
    let u = 10000000;
    if (s >= u) {
      o += Math.floor(s / u);
      s %= u;
    }
    if (o >= u) {
      a += Math.floor(o / u);
      o %= u;
    }
    function c(d, I) {
      let y = d ? String(d) : "";
      if (I) {
        return "0000000".slice(y.length) + y;
      }
      return y;
    }
    return c(a, 0) + c(o, a) + c(s, 1);
  }
  function varint32write(n, buf) {
    if (n >= 0) {
      while (n > 127) {
        buf.push((n & 127) | 128);
        n = n >>> 7;
      }
      buf.push(n);
    } else {
      for (let t = 0; t < 9; t++) {
        buf.push((n & 127) | 128);
        n = n >> 7;
      }
      buf.push(1);
    }
  }
  function varint32read() {
    let n = this.buf[this.pos++];
    let e = n & 127;
    if (!(n & 128)) {
      this.assertBounds();
      return e;
    }
    n = this.buf[this.pos++];
    e |= (n & 127) << 7;
    if (!(n & 128)) {
      this.assertBounds();
      return e;
    }
    n = this.buf[this.pos++];
    e |= (n & 127) << 14;
    if (!(n & 128)) {
      this.assertBounds();
      return e;
    }
    n = this.buf[this.pos++];
    e |= (n & 127) << 21;
    if (!(n & 128)) {
      this.assertBounds();
      return e;
    }
    n = this.buf[this.pos++];
    e |= (n & 15) << 28;
    for (let t = 5; n & 128 && t < 10; t++) {
      n = this.buf[this.pos++];
    }
    if (n & 128) {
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
  function assertBi(n) {
    if (!n) {
      throw new Error(
        "BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support",
      );
    }
  }
  var RE_DECIMAL_STR = /^-?[0-9]+$/;
  var TWO_PWR_32 = 4294967296;
  var HALF_2_PWR_32 = 2147483648;
  var SharedPbLong = class {
    constructor(e, t) {
      this.lo = e | 0;
      this.hi = t | 0;
    }
    isZero() {
      return this.lo == 0 && this.hi == 0;
    }
    toNumber() {
      let e = this.hi * TWO_PWR_32 + (this.lo >>> 0);
      if (!Number.isSafeInteger(e)) {
        throw new Error("cannot convert to safe number");
      }
      return e;
    }
  };
  var PbULong = class extends SharedPbLong {
    static from(e) {
      if (BI) {
        switch (typeof e) {
          case "string":
            if (e == "0") {
              return this.ZERO;
            }
            if (e == "") {
              throw new Error("string is no integer");
            }
            e = BI.C(e);
          case "number":
            if (e === 0) {
              return this.ZERO;
            }
            e = BI.C(e);
          case "bigint":
            if (!e) {
              return this.ZERO;
            }
            if (e < BI.UMIN) {
              throw new Error("signed value for ulong");
            }
            if (e > BI.UMAX) {
              throw new Error("ulong too large");
            }
            BI.V.setBigUint64(0, e, true);
            return new PbULong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
        }
      } else {
        switch (typeof e) {
          case "string":
            if (e == "0") {
              return this.ZERO;
            }
            e = e.trim();
            if (!RE_DECIMAL_STR.test(e)) {
              throw new Error("string is no integer");
            }
            let [t, r, i] = int64fromString(e);
            if (t) {
              throw new Error("signed value for ulong");
            }
            return new PbULong(r, i);
          case "number":
            if (e == 0) {
              return this.ZERO;
            }
            if (!Number.isSafeInteger(e)) {
              throw new Error("number is no integer");
            }
            if (e < 0) {
              throw new Error("signed value for ulong");
            }
            return new PbULong(e, e / TWO_PWR_32);
        }
      }
      throw new Error(`unknown value ${typeof e}`);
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
    static from(e) {
      if (BI) {
        switch (typeof e) {
          case "string":
            if (e == "0") {
              return this.ZERO;
            }
            if (e == "") {
              throw new Error("string is no integer");
            }
            e = BI.C(e);
          case "number":
            if (e === 0) {
              return this.ZERO;
            }
            e = BI.C(e);
          case "bigint":
            if (!e) {
              return this.ZERO;
            }
            if (e < BI.MIN) {
              throw new Error("signed long too small");
            }
            if (e > BI.MAX) {
              throw new Error("signed long too large");
            }
            BI.V.setBigInt64(0, e, true);
            return new PbLong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
        }
      } else {
        switch (typeof e) {
          case "string":
            if (e == "0") {
              return this.ZERO;
            }
            e = e.trim();
            if (!RE_DECIMAL_STR.test(e)) {
              throw new Error("string is no integer");
            }
            let [t, r, i] = int64fromString(e);
            if (t) {
              if (i > HALF_2_PWR_32 || (i == HALF_2_PWR_32 && r != 0)) {
                throw new Error("signed long too small");
              }
            } else if (i >= HALF_2_PWR_32) {
              throw new Error("signed long too large");
            }
            let s = new PbLong(r, i);
            if (t) {
              return s.negate();
            }
            return s;
          case "number":
            if (e == 0) {
              return this.ZERO;
            }
            if (!Number.isSafeInteger(e)) {
              throw new Error("number is no integer");
            }
            if (e > 0) {
              return new PbLong(e, e / TWO_PWR_32);
            }
            return new PbLong(-e, -e / TWO_PWR_32).negate();
        }
      }
      throw new Error(`unknown value ${typeof e}`);
    }
    isNegative() {
      return (this.hi & HALF_2_PWR_32) !== 0;
    }
    negate() {
      let e = ~this.hi;
      let t = this.lo;
      if (t) {
        t = ~t + 1;
      } else {
        e += 1;
      }
      return new PbLong(t, e);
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
    readerFactory: (n) => new BinaryReader(n),
  };
  function binaryReadOptions(n) {
    if (n) {
      return Object.assign(Object.assign({}, defaultsRead), n);
    }
    return defaultsRead;
  }
  var BinaryReader = class {
    constructor(e, t) {
      this.varint64 = varint64read;
      this.uint32 = varint32read;
      this.buf = e;
      this.len = e.length;
      this.pos = 0;
      this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
      this.textDecoder =
        t ??
        new TextDecoder("utf-8", {
          fatal: true,
          ignoreBOM: true,
        });
    }
    tag() {
      let e = this.uint32();
      let t = e >>> 3;
      let r = e & 7;
      if (t <= 0 || r < 0 || r > 5) {
        throw new Error(`illegal tag: field no ${t} wire type ${r}`);
      }
      return [t, r];
    }
    skip(e) {
      let pos = this.pos;
      switch (e) {
        case WireType.Varint:
          while (this.buf[this.pos++] & 128);
          break;
        case WireType.Bit64:
          this.pos += 4;
        case WireType.Bit32:
          this.pos += 4;
          break;
        case WireType.LengthDelimited:
          let r = this.uint32();
          this.pos += r;
          break;
        case WireType.StartGroup:
          let i;
          while ((i = this.tag()[1]) !== WireType.EndGroup) {
            this.skip(i);
          }
          break;
        default:
          throw new Error(`cant skip wire type ${e}`);
      }
      this.assertBounds();
      return this.buf.subarray(pos, this.pos);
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
      let r = -(e & 1);
      e = ((e >>> 1) | ((t & 1) << 31)) ^ r;
      t = (t >>> 1) ^ r;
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
      let e = this.uint32();
      let pos = this.pos;
      this.pos += e;
      this.assertBounds();
      return this.buf.subarray(pos, pos + e);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  };
  var import_fast_text_encoding10 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding11 = __toESM(require_fast_text_encoding());
  function assert(n, e) {
    if (!n) {
      throw new Error(e);
    }
  }
  var FLOAT32_MAX = 3.4028234663852886e38;
  var FLOAT32_MIN = -3.4028234663852886e38;
  var UINT32_MAX = 4294967295;
  var INT32_MAX = 2147483647;
  var INT32_MIN = -2147483648;
  function assertInt32(n) {
    if (typeof n !== "number") {
      throw new Error(`invalid int 32: ${typeof n}`);
    }
    if (!Number.isInteger(n) || n > INT32_MAX || n < INT32_MIN) {
      throw new Error(`invalid int 32: ${n}`);
    }
  }
  function assertUInt32(n) {
    if (typeof n !== "number") {
      throw new Error(`invalid uint 32: ${typeof n}`);
    }
    if (!Number.isInteger(n) || n > UINT32_MAX || n < 0) {
      throw new Error(`invalid uint 32: ${n}`);
    }
  }
  function assertFloat32(n) {
    if (typeof n !== "number") {
      throw new Error(`invalid float 32: ${typeof n}`);
    }
    if (Number.isFinite(n) && (n > FLOAT32_MAX || n < FLOAT32_MIN)) {
      throw new Error(`invalid float 32: ${n}`);
    }
  }
  var defaultsWrite = {
    writeUnknownFields: true,
    writerFactory: () => new BinaryWriter(),
  };
  function binaryWriteOptions(n) {
    if (n) {
      return Object.assign(Object.assign({}, defaultsWrite), n);
    }
    return defaultsWrite;
  }
  var BinaryWriter = class {
    constructor(e) {
      this.stack = [];
      this.textEncoder = e ?? new TextEncoder();
      this.chunks = [];
      this.buf = [];
    }
    finish() {
      this.chunks.push(new Uint8Array(this.buf));
      let e = 0;
      for (let i = 0; i < this.chunks.length; i++) {
        e += this.chunks[i].length;
      }
      let t = new Uint8Array(e);
      let r = 0;
      for (let i = 0; i < this.chunks.length; i++) {
        t.set(this.chunks[i], r);
        r += this.chunks[i].length;
      }
      this.chunks = [];
      return t;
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
      let e = this.finish();
      let t = this.stack.pop();
      if (!t) {
        throw new Error("invalid state, fork stack empty");
      }
      this.chunks = t.chunks;
      this.buf = t.buf;
      this.uint32(e.byteLength);
      return this.raw(e);
    }
    tag(e, t) {
      return this.uint32(((e << 3) | t) >>> 0);
    }
    raw(e) {
      if (this.buf.length) {
        this.chunks.push(new Uint8Array(this.buf));
        this.buf = [];
      }
      this.chunks.push(e);
      return this;
    }
    uint32(e) {
      assertUInt32(e);
      while (e > 127) {
        this.buf.push((e & 127) | 128);
        e = e >>> 7;
      }
      this.buf.push(e);
      return this;
    }
    int32(e) {
      assertInt32(e);
      varint32write(e, this.buf);
      return this;
    }
    bool(e) {
      this.buf.push(e ? 1 : 0);
      return this;
    }
    bytes(e) {
      this.uint32(e.byteLength);
      return this.raw(e);
    }
    string(e) {
      let t = this.textEncoder.encode(e);
      this.uint32(t.byteLength);
      return this.raw(t);
    }
    float(e) {
      assertFloat32(e);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setFloat32(0, e, true);
      return this.raw(t);
    }
    double(e) {
      let t = new Uint8Array(8);
      new DataView(t.buffer).setFloat64(0, e, true);
      return this.raw(t);
    }
    fixed32(e) {
      assertUInt32(e);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setUint32(0, e, true);
      return this.raw(t);
    }
    sfixed32(e) {
      assertInt32(e);
      let t = new Uint8Array(4);
      new DataView(t.buffer).setInt32(0, e, true);
      return this.raw(t);
    }
    sint32(e) {
      assertInt32(e);
      e = ((e << 1) ^ (e >> 31)) >>> 0;
      varint32write(e, this.buf);
      return this;
    }
    sfixed64(e) {
      let t = new Uint8Array(8);
      let r = new DataView(t.buffer);
      let i = PbLong.from(e);
      r.setInt32(0, i.lo, true);
      r.setInt32(4, i.hi, true);
      return this.raw(t);
    }
    fixed64(e) {
      let t = new Uint8Array(8);
      let r = new DataView(t.buffer);
      let i = PbULong.from(e);
      r.setInt32(0, i.lo, true);
      r.setInt32(4, i.hi, true);
      return this.raw(t);
    }
    int64(e) {
      let t = PbLong.from(e);
      varint64write(t.lo, t.hi, this.buf);
      return this;
    }
    sint64(e) {
      let t = PbLong.from(e);
      let r = t.hi >> 31;
      let i = (t.lo << 1) ^ r;
      let s = ((t.hi << 1) | (t.lo >>> 31)) ^ r;
      varint64write(i, s, this.buf);
      return this;
    }
    uint64(e) {
      let t = PbULong.from(e);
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
  function jsonReadOptions(n) {
    if (n) {
      return Object.assign(Object.assign({}, defaultsJsonRead), n);
    }
    return defaultsJsonRead;
  }
  function jsonWriteOptions(n) {
    if (n) {
      return Object.assign(Object.assign({}, defaultsJsonWrite), n);
    }
    return defaultsJsonWrite;
  }
  var import_fast_text_encoding13 = __toESM(require_fast_text_encoding());
  var MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
  var import_fast_text_encoding14 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding15 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding16 = __toESM(require_fast_text_encoding());
  function lowerCamelCase(name) {
    let e = false;
    let t = [];
    for (let r = 0; r < name.length; r++) {
      let i = name.charAt(r);
      if (i == "_") {
        e = true;
      } else if (/\d/.test(i)) {
        t.push(i);
        e = true;
      } else if (e) {
        t.push(i.toUpperCase());
        e = false;
      } else if (r == 0) {
        t.push(i.toLowerCase());
      } else {
        t.push(i);
      }
    }
    return t.join("");
  }
  var ScalarType;
  ((n) => {
    n[(n.DOUBLE = 1)] = "DOUBLE";
    n[(n.FLOAT = 2)] = "FLOAT";
    n[(n.INT64 = 3)] = "INT64";
    n[(n.UINT64 = 4)] = "UINT64";
    n[(n.INT32 = 5)] = "INT32";
    n[(n.FIXED64 = 6)] = "FIXED64";
    n[(n.FIXED32 = 7)] = "FIXED32";
    n[(n.BOOL = 8)] = "BOOL";
    n[(n.STRING = 9)] = "STRING";
    n[(n.BYTES = 12)] = "BYTES";
    n[(n.UINT32 = 13)] = "UINT32";
    n[(n.SFIXED32 = 15)] = "SFIXED32";
    n[(n.SFIXED64 = 16)] = "SFIXED64";
    n[(n.SINT32 = 17)] = "SINT32";
    n[(n.SINT64 = 18)] = "SINT64";
  })(ScalarType || (ScalarType = {}));
  var LongType;
  ((n) => {
    n[(n.BIGINT = 0)] = "BIGINT";
    n[(n.STRING = 1)] = "STRING";
    n[(n.NUMBER = 2)] = "NUMBER";
  })(LongType || (LongType = {}));
  var RepeatType;
  ((n) => {
    n[(n.NO = 0)] = "NO";
    n[(n.PACKED = 1)] = "PACKED";
    n[(n.UNPACKED = 2)] = "UNPACKED";
  })(RepeatType || (RepeatType = {}));
  function normalizeFieldInfo(n) {
    n.localName = n.localName ?? lowerCamelCase(n.name);
    n.jsonName = n.jsonName ?? lowerCamelCase(n.name);
    n.repeat = n.repeat ?? RepeatType.NO;
    n.opt = n.opt ?? (n.repeat || n.oneof ? false : n.kind == "message");
    return n;
  }
  var import_fast_text_encoding17 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding18 = __toESM(require_fast_text_encoding());
  function isOneofGroup(n) {
    if (typeof n !== "object" || n === null || !n.hasOwnProperty("oneofKind")) {
      return false;
    }
    switch (typeof n.oneofKind) {
      case "string":
        if (n[n.oneofKind] === undefined) {
          return false;
        }
        return Object.keys(n).length == 2;
      case "undefined":
        return Object.keys(n).length == 1;
      default:
        return false;
    }
  }
  var ReflectionTypeCheck = class {
    constructor(e) {
      this.fields = e.fields ?? [];
    }
    prepare() {
      if (this.data) {
        return;
      }
      let req = [];
      let known = [];
      let r = [];
      for (let i of this.fields) {
        if (i.oneof) {
          if (!r.includes(i.oneof)) {
            r.push(i.oneof);
            req.push(i.oneof);
            known.push(i.oneof);
          }
        } else {
          known.push(i.localName);
          switch (i.kind) {
            case "scalar":
            case "enum":
              if (!i.opt || i.repeat) {
                req.push(i.localName);
              }
              break;
            case "message":
              if (i.repeat) {
                req.push(i.localName);
              }
              break;
            case "map":
              req.push(i.localName);
              break;
          }
        }
      }
      this.data = {
        req,
        known,
        oneofs: Object.values(r),
      };
    }
    is(e, t, r = false) {
      if (t < 0) {
        return true;
      }
      if (e == null || typeof e !== "object") {
        return false;
      }
      this.prepare();
      let i = Object.keys(e);
      let data = this.data;
      if (
        i.length < data.req.length ||
        data.req.some((o) => !i.includes(o)) ||
        (!r && i.some((o) => !data.known.includes(o)))
      ) {
        return false;
      }
      if (t < 1) {
        return true;
      }
      for (let o of data.oneofs) {
        let a = e[o];
        if (!isOneofGroup(a)) {
          return false;
        }
        if (a.oneofKind === undefined) {
          continue;
        }
        let u = this.fields.find((c) => c.localName === a.oneofKind);
        if (!u || !this.field(a[a.oneofKind], u, r, t)) {
          return false;
        }
      }
      for (let o of this.fields) {
        if (o.oneof === undefined && !this.field(e[o.localName], o, r, t)) {
          return false;
        }
      }
      return true;
    }
    field(e, t, r, i) {
      let t_repeat = t.repeat;
      switch (t.kind) {
        case "scalar":
          if (e === undefined) {
            return t.opt;
          }
          if (t_repeat) {
            return this.scalars(e, t.T, i, t.L);
          }
          return this.scalar(e, t.T, t.L);
        case "enum":
          if (e === undefined) {
            return t.opt;
          }
          if (t_repeat) {
            return this.scalars(e, ScalarType.INT32, i);
          }
          return this.scalar(e, ScalarType.INT32);
        case "message":
          if (e === undefined) {
            return true;
          }
          if (t_repeat) {
            return this.messages(e, t.T(), r, i);
          }
          return this.message(e, t.T(), r, i);
        case "map":
          if (typeof e !== "object" || e === null) {
            return false;
          }
          if (i < 2) {
            return true;
          }
          if (!this.mapKeys(e, t.K, i)) {
            return false;
          }
          switch (t.V.kind) {
            case "scalar":
              return this.scalars(Object.values(e), t.V.T, i, t.V.L);
            case "enum":
              return this.scalars(Object.values(e), ScalarType.INT32, i);
            case "message":
              return this.messages(Object.values(e), t.V.T(), r, i);
          }
          break;
      }
      return true;
    }
    message(e, t, r, i) {
      if (r) {
        return t.isAssignable(e, i);
      }
      return t.is(e, i);
    }
    messages(e, t, r, i) {
      if (!Array.isArray(e)) {
        return false;
      }
      if (i < 2) {
        return true;
      }
      if (r) {
        for (let s = 0; s < e.length && s < i; s++) {
          if (!t.isAssignable(e[s], i - 1)) {
            return false;
          }
        }
      } else {
        for (let s = 0; s < e.length && s < i; s++) {
          if (!t.is(e[s], i - 1)) {
            return false;
          }
        }
      }
      return true;
    }
    scalar(e, t, r) {
      let i = typeof e;
      switch (t) {
        case ScalarType.UINT64:
        case ScalarType.FIXED64:
        case ScalarType.INT64:
        case ScalarType.SFIXED64:
        case ScalarType.SINT64:
          switch (r) {
            case LongType.BIGINT:
              return i == "bigint";
            case LongType.NUMBER:
              return i == "number" && !isNaN(e);
            default:
              return i == "string";
          }
        case ScalarType.BOOL:
          return i == "boolean";
        case ScalarType.STRING:
          return i == "string";
        case ScalarType.BYTES:
          return e instanceof Uint8Array;
        case ScalarType.DOUBLE:
        case ScalarType.FLOAT:
          return i == "number" && !isNaN(e);
        default:
          return i == "number" && Number.isInteger(e);
      }
    }
    scalars(e, t, r, i) {
      if (!Array.isArray(e)) {
        return false;
      }
      if (r < 2) {
        return true;
      }
      if (Array.isArray(e)) {
        for (let s = 0; s < e.length && s < r; s++) {
          if (!this.scalar(e[s], t, i)) {
            return false;
          }
        }
      }
      return true;
    }
    mapKeys(e, t, r) {
      let i = Object.keys(e);
      switch (t) {
        case ScalarType.INT32:
        case ScalarType.FIXED32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
        case ScalarType.UINT32:
          return this.scalars(
            i.slice(0, r).map((s) => parseInt(s)),
            t,
            r,
          );
        case ScalarType.BOOL:
          return this.scalars(
            i.slice(0, r).map((s) => {
              if (s == "true") {
                return true;
              }
              if (s == "false") {
                return false;
              }
              return s;
            }),
            t,
            r,
          );
        default:
          return this.scalars(i, t, r, LongType.STRING);
      }
    }
  };
  var import_fast_text_encoding19 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding20 = __toESM(require_fast_text_encoding());
  function reflectionLongConvert(n, e) {
    switch (e) {
      case LongType.BIGINT:
        return n.toBigInt();
      case LongType.NUMBER:
        return n.toNumber();
      default:
        return n.toString();
    }
  }
  var ReflectionJsonReader = class {
    constructor(e) {
      this.info = e;
    }
    prepare() {
      if (this.fMap === undefined) {
        this.fMap = {};
        let t = this.info.fields ?? [];
        for (let r of t) {
          this.fMap[r.name] = r;
          this.fMap[r.jsonName] = r;
          this.fMap[r.localName] = r;
        }
      }
    }
    assert(e, t, r) {
      if (!e) {
        let i = typeofJsonValue(r);
        if (i == "number" || i == "boolean") {
          i = r.toString();
        }
        throw new Error(
          `Cannot parse JSON ${i} for ${this.info.typeName}#${t}`,
        );
      }
    }
    read(e, t, r) {
      this.prepare();
      let i = [];
      for (let [s, o] of Object.entries(e)) {
        let a = this.fMap[s];
        if (!a) {
          if (!r.ignoreUnknownFields) {
            throw new Error(
              `Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${s}`,
            );
          }
          continue;
        }
        let u = a.localName;
        let c;
        if (a.oneof) {
          if (
            o === null &&
            (a.kind !== "enum" || a.T()[0] !== "google.protobuf.NullValue")
          ) {
            continue;
          }
          if (i.includes(a.oneof)) {
            throw new Error(
              `Multiple members of the oneof group "${a.oneof}" of ${this.info.typeName} are present in JSON.`,
            );
          }
          i.push(a.oneof);
          c = t[a.oneof] = {
            oneofKind: u,
          };
        } else {
          c = t;
        }
        if (a.kind == "map") {
          if (o === null) {
            continue;
          }
          this.assert(isJsonObject(o), a.name, o);
          let d = c[u];
          for (let [I, y] of Object.entries(o)) {
            this.assert(y !== null, `${a.name} map value`, null);
            let m;
            switch (a.V.kind) {
              case "message":
                m = a.V.T().internalJsonRead(y, r);
                break;
              case "enum":
                m = this.enum(a.V.T(), y, a.name, r.ignoreUnknownFields);
                if (m === false) {
                  continue;
                }
                break;
              case "scalar":
                m = this.scalar(y, a.V.T, a.V.L, a.name);
                break;
            }
            this.assert(m !== undefined, `${a.name} map value`, y);
            let w = I;
            if (a.K == ScalarType.BOOL) {
              w = w == "true" ? true : w == "false" ? false : w;
            }
            w = this.scalar(w, a.K, LongType.STRING, a.name).toString();
            d[w] = m;
          }
        } else if (a.repeat) {
          if (o === null) {
            continue;
          }
          this.assert(Array.isArray(o), a.name, o);
          let d = c[u];
          for (let I of o) {
            this.assert(I !== null, a.name, null);
            let y;
            switch (a.kind) {
              case "message":
                y = a.T().internalJsonRead(I, r);
                break;
              case "enum":
                y = this.enum(a.T(), I, a.name, r.ignoreUnknownFields);
                if (y === false) {
                  continue;
                }
                break;
              case "scalar":
                y = this.scalar(I, a.T, a.L, a.name);
                break;
            }
            this.assert(y !== undefined, a.name, o);
            d.push(y);
          }
        } else {
          switch (a.kind) {
            case "message":
              if (o === null && a.T().typeName != "google.protobuf.Value") {
                this.assert(
                  a.oneof === undefined,
                  `${a.name} (oneof member)`,
                  null,
                );
                continue;
              }
              c[u] = a.T().internalJsonRead(o, r, c[u]);
              break;
            case "enum":
              let d = this.enum(a.T(), o, a.name, r.ignoreUnknownFields);
              if (d === false) {
                continue;
              }
              c[u] = d;
              break;
            case "scalar":
              c[u] = this.scalar(o, a.T, a.L, a.name);
              break;
          }
        }
      }
    }
    enum(e, t, r, i) {
      if (e[0] == "google.protobuf.NullValue") {
        assert(
          t === null || t === "NULL_VALUE",
          `Unable to parse field ${this.info.typeName}#${r}, enum ${e[0]} only accepts null.`,
        );
      }
      if (t === null) {
        return 0;
      }
      switch (typeof t) {
        case "number":
          assert(
            Number.isInteger(t),
            `Unable to parse field ${this.info.typeName}#${r}, enum can only be integral number, got ${t}.`,
          );
          return t;
        case "string":
          let s = t;
          if (e[2] && t.substring(0, e[2].length) === e[2]) {
            s = t.substring(e[2].length);
          }
          let o = e[1][s];
          if (typeof o === "undefined" && i) {
            return false;
          }
          assert(
            typeof o === "number",
            `Unable to parse field ${this.info.typeName}#${r}, enum ${e[0]} has no value for "${t}".`,
          );
          return o;
      }
      assert(
        false,
        `Unable to parse field ${this.info.typeName}#${r}, cannot parse enum value from ${typeof t}".`,
      );
    }
    scalar(e, t, r, i) {
      let s;
      try {
        switch (t) {
          case ScalarType.DOUBLE:
          case ScalarType.FLOAT:
            if (e === null) {
              return 0;
            }
            if (e === "NaN") {
              return Number.NaN;
            }
            if (e === "Infinity") {
              return Number.POSITIVE_INFINITY;
            }
            if (e === "-Infinity") {
              return Number.NEGATIVE_INFINITY;
            }
            if (e === "") {
              s = "empty string";
              break;
            }
            if (typeof e === "string" && e.trim().length !== e.length) {
              s = "extra whitespace";
              break;
            }
            if (typeof e !== "string" && typeof e !== "number") {
              break;
            }
            let o = Number(e);
            if (Number.isNaN(o)) {
              s = "not a number";
              break;
            }
            if (!Number.isFinite(o)) {
              s = "too large or small";
              break;
            }
            if (t == ScalarType.FLOAT) {
              assertFloat32(o);
            }
            return o;
          case ScalarType.INT32:
          case ScalarType.FIXED32:
          case ScalarType.SFIXED32:
          case ScalarType.SINT32:
          case ScalarType.UINT32:
            if (e === null) {
              return 0;
            }
            let a;
            if (typeof e === "number") {
              a = e;
            } else if (e === "") {
              s = "empty string";
            } else {
              if (typeof e === "string") {
                if (e.trim().length !== e.length) {
                  s = "extra whitespace";
                } else {
                  a = Number(e);
                }
              }
            }
            if (a === undefined) {
              break;
            }
            if (t == ScalarType.UINT32) {
              assertUInt32(a);
            } else {
              assertInt32(a);
            }
            return a;
          case ScalarType.INT64:
          case ScalarType.SFIXED64:
          case ScalarType.SINT64:
            if (e === null) {
              return reflectionLongConvert(PbLong.ZERO, r);
            }
            if (typeof e !== "number" && typeof e !== "string") {
              break;
            }
            return reflectionLongConvert(PbLong.from(e), r);
          case ScalarType.FIXED64:
          case ScalarType.UINT64:
            if (e === null) {
              return reflectionLongConvert(PbULong.ZERO, r);
            }
            if (typeof e !== "number" && typeof e !== "string") {
              break;
            }
            return reflectionLongConvert(PbULong.from(e), r);
          case ScalarType.BOOL:
            if (e === null) {
              return false;
            }
            if (typeof e !== "boolean") {
              break;
            }
            return e;
          case ScalarType.STRING:
            if (e === null) {
              return "";
            }
            if (typeof e !== "string") {
              s = "extra whitespace";
              break;
            }
            try {
              encodeURIComponent(e);
            } catch (u) {
              u = "invalid UTF8";
              break;
            }
            return e;
          case ScalarType.BYTES:
            if (e === null || e === "") {
              return new Uint8Array(0);
            }
            if (typeof e !== "string") {
              break;
            }
            return base64decode(e);
        }
      } catch (error) {
        s = error.message;
      }
      this.assert(false, i + (s ? ` - ${s}` : ""), e);
    }
  };
  var import_fast_text_encoding21 = __toESM(require_fast_text_encoding());
  var ReflectionJsonWriter = class {
    constructor(e) {
      this.fields = e.fields ?? [];
    }
    write(e, t) {
      let r = {};
      let i = e;
      for (let s of this.fields) {
        if (!s.oneof) {
          let c = this.field(s, i[s.localName], t);
          if (c !== undefined) {
            r[t.useProtoFieldName ? s.name : s.jsonName] = c;
          }
          continue;
        }
        let o = i[s.oneof];
        if (o.oneofKind !== s.localName) {
          continue;
        }
        let a =
          s.kind == "scalar" || s.kind == "enum"
            ? Object.assign(Object.assign({}, t), {
                emitDefaultValues: true,
              })
            : t;
        let u = this.field(s, o[s.localName], a);
        assert(u !== undefined);
        r[t.useProtoFieldName ? s.name : s.jsonName] = u;
      }
      return r;
    }
    field(e, t, r) {
      let i;
      if (e.kind == "map") {
        assert(typeof t === "object" && t !== null);
        let s = {};
        switch (e.V.kind) {
          case "scalar":
            for (let [u, c] of Object.entries(t)) {
              let d = this.scalar(e.V.T, c, e.name, false, true);
              assert(d !== undefined);
              s[u.toString()] = d;
            }
            break;
          case "message":
            let o = e.V.T();
            for (let [u, c] of Object.entries(t)) {
              let d = this.message(o, c, e.name, r);
              assert(d !== undefined);
              s[u.toString()] = d;
            }
            break;
          case "enum":
            let a = e.V.T();
            for (let [u, c] of Object.entries(t)) {
              assert(c === undefined || typeof c === "number");
              let d = this.enum(a, c, e.name, false, true, r.enumAsInteger);
              assert(d !== undefined);
              s[u.toString()] = d;
            }
            break;
        }
        if (r.emitDefaultValues || Object.keys(s).length > 0) {
          i = s;
        }
      } else if (e.repeat) {
        assert(Array.isArray(t));
        let s = [];
        switch (e.kind) {
          case "scalar":
            for (let u = 0; u < t.length; u++) {
              let c = this.scalar(e.T, t[u], e.name, e.opt, true);
              assert(c !== undefined);
              s.push(c);
            }
            break;
          case "enum":
            let o = e.T();
            for (let u = 0; u < t.length; u++) {
              assert(t[u] === undefined || typeof t[u] === "number");
              let c = this.enum(o, t[u], e.name, e.opt, true, r.enumAsInteger);
              assert(c !== undefined);
              s.push(c);
            }
            break;
          case "message":
            let a = e.T();
            for (let u = 0; u < t.length; u++) {
              let c = this.message(a, t[u], e.name, r);
              assert(c !== undefined);
              s.push(c);
            }
            break;
        }
        if (r.emitDefaultValues || s.length > 0 || r.emitDefaultValues) {
          i = s;
        }
      } else {
        switch (e.kind) {
          case "scalar":
            i = this.scalar(e.T, t, e.name, e.opt, r.emitDefaultValues);
            break;
          case "enum":
            i = this.enum(
              e.T(),
              t,
              e.name,
              e.opt,
              r.emitDefaultValues,
              r.enumAsInteger,
            );
            break;
          case "message":
            i = this.message(e.T(), t, e.name, r);
            break;
        }
      }
      return i;
    }
    enum(e, t, r, i, s, o) {
      if (e[0] == "google.protobuf.NullValue") {
        if (!s && !i) {
          return undefined;
        }
        return null;
      }
      if (t === undefined) {
        assert(i);
        return;
      }
      if (!(t === 0 && !s && !i)) {
        assert(typeof t === "number");
        assert(Number.isInteger(t));
        if (o || !e[1].hasOwnProperty(t)) {
          return t;
        }
        if (e[2]) {
          return e[2] + e[1][t];
        }
        return e[1][t];
      }
    }
    message(e, t, r, i) {
      if (t === undefined) {
        if (i.emitDefaultValues) {
          return null;
        }
        return undefined;
      }
      return e.internalJsonWrite(t, i);
    }
    scalar(e, t, r, i, s) {
      if (t === undefined) {
        assert(i);
        return;
      }
      let o = s || i;
      switch (e) {
        case ScalarType.INT32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
          if (t === 0) {
            return o ? 0 : undefined;
          }
          assertInt32(t);
          return t;
        case ScalarType.FIXED32:
        case ScalarType.UINT32:
          if (t === 0) {
            return o ? 0 : undefined;
          }
          assertUInt32(t);
          return t;
        case ScalarType.FLOAT:
          assertFloat32(t);
        case ScalarType.DOUBLE:
          if (t === 0) {
            if (o) {
              return 0;
            }
            return undefined;
          }
          assert(typeof t === "number");
          if (Number.isNaN(t)) {
            return "NaN";
          }
          if (t === Number.POSITIVE_INFINITY) {
            return "Infinity";
          }
          if (t === Number.NEGATIVE_INFINITY) {
            return "-Infinity";
          }
          return t;
        case ScalarType.STRING:
          if (t === "") {
            return o ? "" : undefined;
          }
          assert(typeof t === "string");
          return t;
        case ScalarType.BOOL:
          if (t === false) {
            return o ? false : undefined;
          }
          assert(typeof t === "boolean");
          return t;
        case ScalarType.UINT64:
        case ScalarType.FIXED64:
          assert(
            typeof t === "number" ||
              typeof t === "string" ||
              typeof t === "bigint",
          );
          let a = PbULong.from(t);
          if (a.isZero() && !o) {
            return undefined;
          }
          return a.toString();
        case ScalarType.INT64:
        case ScalarType.SFIXED64:
        case ScalarType.SINT64:
          assert(
            typeof t === "number" ||
              typeof t === "string" ||
              typeof t === "bigint",
          );
          let u = PbLong.from(t);
          if (u.isZero() && !o) {
            return undefined;
          }
          return u.toString();
        case ScalarType.BYTES:
          assert(t instanceof Uint8Array);
          if (t.byteLength) {
            return base64encode(t);
          }
          if (o) {
            return "";
          }
          return undefined;
      }
    }
  };
  var import_fast_text_encoding22 = __toESM(require_fast_text_encoding());
  var import_fast_text_encoding23 = __toESM(require_fast_text_encoding());
  function reflectionScalarDefault(n, e = LongType.STRING) {
    switch (n) {
      case ScalarType.BOOL:
        return false;
      case ScalarType.UINT64:
      case ScalarType.FIXED64:
        return reflectionLongConvert(PbULong.ZERO, e);
      case ScalarType.INT64:
      case ScalarType.SFIXED64:
      case ScalarType.SINT64:
        return reflectionLongConvert(PbLong.ZERO, e);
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
    constructor(e) {
      this.info = e;
    }
    prepare() {
      if (!this.fieldNoToField) {
        let t = this.info.fields ?? [];
        this.fieldNoToField = new Map(t.map((r) => [r.no, r]));
      }
    }
    read(e, t, r, i) {
      this.prepare();
      let s = i === undefined ? e.len : e.pos + i;
      while (e.pos < s) {
        let [o, a] = e.tag();
        let u = this.fieldNoToField.get(o);
        if (!u) {
          let y = r.readUnknownField;
          if (y == "throw") {
            throw new Error(
              `Unknown field ${o} (wire type ${a}) for ${this.info.typeName}`,
            );
          }
          let m = e.skip(a);
          if (y !== false) {
            (y === true ? UnknownFieldHandler.onRead : y)(
              this.info.typeName,
              t,
              o,
              a,
              m,
            );
          }
          continue;
        }
        let c = t;
        let d = u.repeat;
        let I = u.localName;
        if (u.oneof) {
          c = c[u.oneof];
          if (c.oneofKind !== I) {
            c = t[u.oneof] = {
              oneofKind: I,
            };
          }
        }
        switch (u.kind) {
          case "scalar":
          case "enum":
            let y = u.kind == "enum" ? ScalarType.INT32 : u.T;
            let m = u.kind == "scalar" ? u.L : undefined;
            if (d) {
              let x = c[I];
              if (
                a == WireType.LengthDelimited &&
                y != ScalarType.STRING &&
                y != ScalarType.BYTES
              ) {
                let p = e.uint32() + e.pos;
                while (e.pos < p) {
                  x.push(this.scalar(e, y, m));
                }
              } else {
                x.push(this.scalar(e, y, m));
              }
            } else {
              c[I] = this.scalar(e, y, m);
            }
            break;
          case "message":
            if (d) {
              let x = c[I];
              let p = u.T().internalBinaryRead(e, e.uint32(), r);
              x.push(p);
            } else {
              c[I] = u.T().internalBinaryRead(e, e.uint32(), r, c[I]);
            }
            break;
          case "map":
            let [w, U] = this.mapEntry(u, e, r);
            c[I][w] = U;
            break;
        }
      }
    }
    mapEntry(e, t, r) {
      let i = t.uint32();
      let s = t.pos + i;
      let o;
      let a;
      while (t.pos < s) {
        let [u, c] = t.tag();
        switch (u) {
          case 1:
            if (e.K == ScalarType.BOOL) {
              o = t.bool().toString();
            } else {
              o = this.scalar(t, e.K, LongType.STRING);
            }
            break;
          case 2:
            switch (e.V.kind) {
              case "scalar":
                a = this.scalar(t, e.V.T, e.V.L);
                break;
              case "enum":
                a = t.int32();
                break;
              case "message":
                a = e.V.T().internalBinaryRead(t, t.uint32(), r);
                break;
            }
            break;
          default:
            throw new Error(
              `Unknown field ${u} (wire type ${c}) in map entry for ${this.info.typeName}#${e.name}`,
            );
        }
      }
      if (o === undefined) {
        let u = reflectionScalarDefault(e.K);
        o = e.K == ScalarType.BOOL ? u.toString() : u;
      }
      if (a === undefined) {
        switch (e.V.kind) {
          case "scalar":
            a = reflectionScalarDefault(e.V.T, e.V.L);
            break;
          case "enum":
            a = 0;
            break;
          case "message":
            a = e.V.T().create();
            break;
        }
      }
      return [o, a];
    }
    scalar(e, t, r) {
      switch (t) {
        case ScalarType.INT32:
          return e.int32();
        case ScalarType.STRING:
          return e.string();
        case ScalarType.BOOL:
          return e.bool();
        case ScalarType.DOUBLE:
          return e.double();
        case ScalarType.FLOAT:
          return e.float();
        case ScalarType.INT64:
          return reflectionLongConvert(e.int64(), r);
        case ScalarType.UINT64:
          return reflectionLongConvert(e.uint64(), r);
        case ScalarType.FIXED64:
          return reflectionLongConvert(e.fixed64(), r);
        case ScalarType.FIXED32:
          return e.fixed32();
        case ScalarType.BYTES:
          return e.bytes();
        case ScalarType.UINT32:
          return e.uint32();
        case ScalarType.SFIXED32:
          return e.sfixed32();
        case ScalarType.SFIXED64:
          return reflectionLongConvert(e.sfixed64(), r);
        case ScalarType.SINT32:
          return e.sint32();
        case ScalarType.SINT64:
          return reflectionLongConvert(e.sint64(), r);
      }
    }
  };
  var import_fast_text_encoding24 = __toESM(require_fast_text_encoding());
  var ReflectionBinaryWriter = class {
    constructor(e) {
      this.info = e;
    }
    prepare() {
      if (!this.fields) {
        let e = this.info.fields ? this.info.fields.concat() : [];
        this.fields = e.sort((t, r) => t.no - r.no);
      }
    }
    write(e, t, r) {
      this.prepare();
      for (let s of this.fields) {
        let o;
        let a;
        let u = s.repeat;
        let c = s.localName;
        if (s.oneof) {
          let d = e[s.oneof];
          if (d.oneofKind !== c) {
            continue;
          }
          o = d[c];
          a = true;
        } else {
          o = e[c];
          a = false;
        }
        switch (s.kind) {
          case "scalar":
          case "enum":
            let d = s.kind == "enum" ? ScalarType.INT32 : s.T;
            if (u) {
              assert(Array.isArray(o));
              if (u == RepeatType.PACKED) {
                this.packed(t, d, s.no, o);
              } else {
                for (let I of o) {
                  this.scalar(t, d, s.no, I, true);
                }
              }
            } else {
              if (o === undefined) {
                assert(s.opt);
              } else {
                this.scalar(t, d, s.no, o, a || s.opt);
              }
            }
            break;
          case "message":
            if (u) {
              assert(Array.isArray(o));
              for (let I of o) {
                this.message(t, r, s.T(), s.no, I);
              }
            } else {
              this.message(t, r, s.T(), s.no, o);
            }
            break;
          case "map":
            assert(typeof o === "object" && o !== null);
            for (let [I, y] of Object.entries(o)) {
              this.mapEntry(t, r, s, I, y);
            }
            break;
        }
      }
      let r_writeUnknownFields = r.writeUnknownFields;
      if (r_writeUnknownFields !== false) {
        (r_writeUnknownFields === true
          ? UnknownFieldHandler.onWrite
          : r_writeUnknownFields)(this.info.typeName, e, t);
      }
    }
    mapEntry(e, t, r, i, s) {
      e.tag(r.no, WireType.LengthDelimited);
      e.fork();
      let o = i;
      switch (r.K) {
        case ScalarType.INT32:
        case ScalarType.FIXED32:
        case ScalarType.UINT32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
          o = Number.parseInt(i);
          break;
        case ScalarType.BOOL:
          assert(i == "true" || i == "false");
          o = i == "true";
          break;
      }
      this.scalar(e, r.K, 1, o, true);
      switch (r.V.kind) {
        case "scalar":
          this.scalar(e, r.V.T, 2, s, true);
          break;
        case "enum":
          this.scalar(e, ScalarType.INT32, 2, s, true);
          break;
        case "message":
          this.message(e, t, r.V.T(), 2, s);
          break;
      }
      e.join();
    }
    message(e, t, r, i, s) {
      if (s !== undefined) {
        r.internalBinaryWrite(s, e.tag(i, WireType.LengthDelimited).fork(), t);
        e.join();
      }
    }
    scalar(e, t, r, i, s) {
      let [o, a, u] = this.scalarInfo(t, i);
      if (!u || s) {
        e.tag(r, o);
        e[a](i);
      }
    }
    packed(e, t, r, i) {
      if (!i.length) {
        return;
      }
      assert(t !== ScalarType.BYTES && t !== ScalarType.STRING);
      e.tag(r, WireType.LengthDelimited);
      e.fork();
      let [, s] = this.scalarInfo(t);
      for (let o = 0; o < i.length; o++) {
        e[s](i[o]);
      }
      e.join();
    }
    scalarInfo(e, t) {
      let b_Varint = WireType.Varint;
      let i;
      let s = t === undefined;
      let o = t === 0;
      switch (e) {
        case ScalarType.INT32:
          i = "int32";
          break;
        case ScalarType.STRING:
          o = s || !t.length;
          b_Varint = WireType.LengthDelimited;
          i = "string";
          break;
        case ScalarType.BOOL:
          o = t === false;
          i = "bool";
          break;
        case ScalarType.UINT32:
          i = "uint32";
          break;
        case ScalarType.DOUBLE:
          b_Varint = WireType.Bit64;
          i = "double";
          break;
        case ScalarType.FLOAT:
          b_Varint = WireType.Bit32;
          i = "float";
          break;
        case ScalarType.INT64:
          o = s || PbLong.from(t).isZero();
          i = "int64";
          break;
        case ScalarType.UINT64:
          o = s || PbULong.from(t).isZero();
          i = "uint64";
          break;
        case ScalarType.FIXED64:
          o = s || PbULong.from(t).isZero();
          b_Varint = WireType.Bit64;
          i = "fixed64";
          break;
        case ScalarType.BYTES:
          o = s || !t.byteLength;
          b_Varint = WireType.LengthDelimited;
          i = "bytes";
          break;
        case ScalarType.FIXED32:
          b_Varint = WireType.Bit32;
          i = "fixed32";
          break;
        case ScalarType.SFIXED32:
          b_Varint = WireType.Bit32;
          i = "sfixed32";
          break;
        case ScalarType.SFIXED64:
          o = s || PbLong.from(t).isZero();
          b_Varint = WireType.Bit64;
          i = "sfixed64";
          break;
        case ScalarType.SINT32:
          i = "sint32";
          break;
        case ScalarType.SINT64:
          o = s || PbLong.from(t).isZero();
          i = "sint64";
          break;
      }
      return [b_Varint, i, s || o];
    }
  };
  var import_fast_text_encoding25 = __toESM(require_fast_text_encoding());
  function reflectionCreate(n) {
    let e = n.messagePrototype
      ? Object.create(n.messagePrototype)
      : Object.defineProperty({}, MESSAGE_TYPE, {
          value: n,
        });
    for (let t of n.fields) {
      let r = t.localName;
      if (!t.opt) {
        if (t.oneof) {
          e[t.oneof] = {
            oneofKind: undefined,
          };
        } else if (t.repeat) {
          e[r] = [];
        } else {
          switch (t.kind) {
            case "scalar":
              e[r] = reflectionScalarDefault(t.T, t.L);
              break;
            case "enum":
              e[r] = 0;
              break;
            case "map":
              e[r] = {};
              break;
          }
        }
      }
    }
    return e;
  }
  var import_fast_text_encoding26 = __toESM(require_fast_text_encoding());
  function reflectionMergePartial(n, e, t) {
    let r;
    let i = t;
    let s;
    for (let o of n.fields) {
      let a = o.localName;
      if (o.oneof) {
        let u = i[o.oneof];
        if (u?.oneofKind == null) {
          continue;
        }
        r = u[a];
        s = e[o.oneof];
        s.oneofKind = u.oneofKind;
        if (r == null) {
          delete s[a];
          continue;
        }
      } else {
        r = i[a];
        s = e;
        if (r == null) {
          continue;
        }
      }
      if (o.repeat) {
        s[a].length = r.length;
      }
      switch (o.kind) {
        case "scalar":
        case "enum":
          if (o.repeat) {
            for (let c = 0; c < r.length; c++) {
              s[a][c] = r[c];
            }
          } else {
            s[a] = r;
          }
          break;
        case "message":
          let u = o.T();
          if (o.repeat) {
            for (let c = 0; c < r.length; c++) {
              s[a][c] = u.create(r[c]);
            }
          } else {
            if (s[a] === undefined) {
              s[a] = u.create(r);
            } else {
              u.mergePartial(s[a], r);
            }
          }
          break;
        case "map":
          switch (o.V.kind) {
            case "scalar":
            case "enum":
              Object.assign(s[a], r);
              break;
            case "message":
              let c = o.V.T();
              for (let d of Object.keys(r)) {
                s[a][d] = c.create(r[d]);
              }
              break;
          }
          break;
      }
    }
  }
  var import_fast_text_encoding27 = __toESM(require_fast_text_encoding());
  function reflectionEquals(n, e, t) {
    if (e === t) {
      return true;
    }
    if (!e || !t) {
      return false;
    }
    for (let r of n.fields) {
      let i = r.localName;
      let s = r.oneof ? e[r.oneof][i] : e[i];
      let o = r.oneof ? t[r.oneof][i] : t[i];
      switch (r.kind) {
        case "enum":
        case "scalar":
          let a = r.kind == "enum" ? ScalarType.INT32 : r.T;
          if (
            !(r.repeat ? repeatedPrimitiveEq(a, s, o) : primitiveEq(a, s, o))
          ) {
            return false;
          }
          break;
        case "map":
          if (
            !(r.V.kind == "message"
              ? repeatedMsgEq(r.V.T(), Object_values(s), Object_values(o))
              : repeatedPrimitiveEq(
                  r.V.kind == "enum" ? ScalarType.INT32 : r.V.T,
                  Object_values(s),
                  Object_values(o),
                ))
          ) {
            return false;
          }
          break;
        case "message":
          let u = r.T();
          if (!(r.repeat ? repeatedMsgEq(u, s, o) : u.equals(s, o))) {
            return false;
          }
          break;
      }
    }
    return true;
  }
  var Object_values = Object.values;
  function primitiveEq(n, e, t) {
    if (e === t) {
      return true;
    }
    if (n !== ScalarType.BYTES) {
      return false;
    }
    let r = e;
    let i = t;
    if (r.length !== i.length) {
      return false;
    }
    for (let s = 0; s < r.length; s++) {
      if (r[s] != i[s]) {
        return false;
      }
    }
    return true;
  }
  function repeatedPrimitiveEq(n, e, t) {
    if (e.length !== t.length) {
      return false;
    }
    for (let r = 0; r < e.length; r++) {
      if (!primitiveEq(n, e[r], t[r])) {
        return false;
      }
    }
    return true;
  }
  function repeatedMsgEq(n, e, t) {
    if (e.length !== t.length) {
      return false;
    }
    for (let r = 0; r < e.length; r++) {
      if (!n.equals(e[r], t[r])) {
        return false;
      }
    }
    return true;
  }
  var baseDescriptors = Object.getOwnPropertyDescriptors(
    Object.getPrototypeOf({}),
  );
  var MessageType = class {
    constructor(e, t, r) {
      this.defaultCheckDepth = 16;
      this.typeName = e;
      this.fields = t.map(normalizeFieldInfo);
      this.options = r ?? {};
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
    create(e) {
      let t = reflectionCreate(this);
      if (e !== undefined) {
        reflectionMergePartial(this, t, e);
      }
      return t;
    }
    clone(e) {
      let t = this.create();
      reflectionMergePartial(this, t, e);
      return t;
    }
    equals(e, t) {
      return reflectionEquals(this, e, t);
    }
    is(e, t = this.defaultCheckDepth) {
      return this.refTypeCheck.is(e, t, false);
    }
    isAssignable(e, t = this.defaultCheckDepth) {
      return this.refTypeCheck.is(e, t, true);
    }
    mergePartial(e, t) {
      reflectionMergePartial(this, e, t);
    }
    fromBinary(e, t) {
      let r = binaryReadOptions(t);
      return this.internalBinaryRead(r.readerFactory(e), e.byteLength, r);
    }
    fromJson(e, t) {
      return this.internalJsonRead(e, jsonReadOptions(t));
    }
    fromJsonString(e, t) {
      let r = JSON.parse(e);
      return this.fromJson(r, t);
    }
    toJson(e, t) {
      return this.internalJsonWrite(e, jsonWriteOptions(t));
    }
    toJsonString(e, t) {
      let i = this.toJson(e, t);
      return JSON.stringify(i, null, t?.prettySpaces ?? 0);
    }
    toBinary(e, t) {
      let r = binaryWriteOptions(t);
      return this.internalBinaryWrite(e, r.writerFactory(), r).finish();
    }
    internalJsonRead(e, t, r) {
      if (e !== null && typeof e === "object" && !Array.isArray(e)) {
        let i = r ?? this.create();
        this.refJsonReader.read(e, i, t);
        return i;
      }
      throw new Error(
        `Unable to parse message ${this.typeName} from JSON ${typeofJsonValue(e)}.`,
      );
    }
    internalJsonWrite(e, t) {
      return this.refJsonWriter.write(e, t);
    }
    internalBinaryWrite(e, t, r) {
      this.refBinWriter.write(e, t, r);
      return t;
    }
    internalBinaryRead(e, t, r, i) {
      let s = i ?? this.create();
      this.refBinReader.read(e, s, r, t);
      return s;
    }
  };
  var import_fast_text_encoding28 = __toESM(require_fast_text_encoding(), 1);

  // ---- protobuf messages: youtube.request.init ----
  var OnesieRequest$Type = class extends MessageType {
    constructor() {
      super("youtube.request.init.OnesieRequest", [
        {
          no: 3,
          name: "encryptedInnertubeRequest",
          kind: "message",
          T: () => EncryptedInnertubeRequest,
        },
      ]);
    }
    create(e) {
      let t = globalThis.Object.create(this.messagePrototype);
      if (e !== undefined) {
        reflectionMergePartial(this, t, e);
      }
      return t;
    }
    internalBinaryRead(e, t, r, i) {
      let s = i ?? this.create();
      let o = e.pos + t;
      while (e.pos < o) {
        let [a, u] = e.tag();
        switch (a) {
          case 3:
            s.encryptedInnertubeRequest =
              EncryptedInnertubeRequest.internalBinaryRead(
                e,
                e.uint32(),
                r,
                s.encryptedInnertubeRequest,
              );
            break;
          default:
            let c = r.readUnknownField;
            if (c === "throw") {
              throw new globalThis.Error(
                `Unknown field ${a} (wire type ${u}) for ${this.typeName}`,
              );
            }
            let d = e.skip(u);
            if (c !== false) {
              (c === true ? UnknownFieldHandler.onRead : c)(
                this.typeName,
                s,
                a,
                u,
                d,
              );
            }
        }
      }
      return s;
    }
    internalBinaryWrite(e, t, r) {
      if (e.encryptedInnertubeRequest) {
        EncryptedInnertubeRequest.internalBinaryWrite(
          e.encryptedInnertubeRequest,
          t.tag(3, WireType.LengthDelimited).fork(),
          r,
        ).join();
      }
      let r_writeUnknownFields = r.writeUnknownFields;
      if (r_writeUnknownFields !== false) {
        (r_writeUnknownFields == true
          ? UnknownFieldHandler.onWrite
          : r_writeUnknownFields)(this.typeName, e, t);
      }
      return t;
    }
  };
  var OnesieRequest = new OnesieRequest$Type();
  var EncryptedInnertubeRequest$Type = class extends MessageType {
    constructor() {
      super("youtube.request.init.EncryptedInnertubeRequest", [
        {
          no: 2,
          name: "encryptedOnesieInnertubeRequest",
          kind: "scalar",
          T: 12,
        },
        {
          no: 5,
          name: "encryptedClientKey",
          kind: "scalar",
          T: 12,
        },
        {
          no: 6,
          name: "iv",
          kind: "scalar",
          T: 12,
        },
        {
          no: 7,
          name: "hmac",
          kind: "scalar",
          T: 12,
        },
      ]);
    }
    create(e) {
      let t = globalThis.Object.create(this.messagePrototype);
      t.encryptedOnesieInnertubeRequest = new Uint8Array(0);
      t.encryptedClientKey = new Uint8Array(0);
      t.iv = new Uint8Array(0);
      t.hmac = new Uint8Array(0);
      if (e !== undefined) {
        reflectionMergePartial(this, t, e);
      }
      return t;
    }
    internalBinaryRead(e, t, r, i) {
      let s = i ?? this.create();
      let o = e.pos + t;
      while (e.pos < o) {
        let [a, u] = e.tag();
        switch (a) {
          case 2:
            s.encryptedOnesieInnertubeRequest = e.bytes();
            break;
          case 5:
            s.encryptedClientKey = e.bytes();
            break;
          case 6:
            s.iv = e.bytes();
            break;
          case 7:
            s.hmac = e.bytes();
            break;
          default:
            let c = r.readUnknownField;
            if (c === "throw") {
              throw new globalThis.Error(
                `Unknown field ${a} (wire type ${u}) for ${this.typeName}`,
              );
            }
            let d = e.skip(u);
            if (c !== false) {
              (c === true ? UnknownFieldHandler.onRead : c)(
                this.typeName,
                s,
                a,
                u,
                d,
              );
            }
        }
      }
      return s;
    }
    internalBinaryWrite(e, t, r) {
      if (e.encryptedOnesieInnertubeRequest.length) {
        t.tag(2, WireType.LengthDelimited).bytes(
          e.encryptedOnesieInnertubeRequest,
        );
      }
      if (e.encryptedClientKey.length) {
        t.tag(5, WireType.LengthDelimited).bytes(e.encryptedClientKey);
      }
      if (e.iv.length) {
        t.tag(6, WireType.LengthDelimited).bytes(e.iv);
      }
      if (e.hmac.length) {
        t.tag(7, WireType.LengthDelimited).bytes(e.hmac);
      }
      let r_writeUnknownFields = r.writeUnknownFields;
      if (r_writeUnknownFields !== false) {
        (r_writeUnknownFields == true
          ? UnknownFieldHandler.onWrite
          : r_writeUnknownFields)(this.typeName, e, t);
      }
      return t;
    }
  };
  var EncryptedInnertubeRequest = new EncryptedInnertubeRequest$Type();

  // ---- request routing ----
  var HOT_HASH_HEADER = "x-youtube-hot-hash-data";
  var CONTENT_ENCODING_HEADER = "content-encoding";
  function bytesEqual(left, right) {
    if (left.length !== right.length) {
      return false;
    }
    for (let index = 0; index < left.length; index++) {
      if (left[index] !== right[index]) {
        return false;
      }
    }
    return true;
  }
  function deleteCachedKey(config, platformKey) {
    if (config[platformKey]) {
      delete config[platformKey];
      return true;
    }
    return false;
  }

  // log_event: strip Content-Encoding so the response script can rewrite the body.
  // The hot-hash header is only kept while a cached client key exists.
  function handleLogEvent(context) {
    let hasClientKey = !!context.config[context.platformKey]?.clientKey;
    let headers = {
      ...context.headers,
    };
    for (let headerName of Object.keys(headers)) {
      let lowerName = headerName.toLowerCase();
      if (
        lowerName === CONTENT_ENCODING_HEADER ||
        (!hasClientKey && lowerName === HOT_HASH_HEADER)
      ) {
        delete headers[headerName];
      }
    }
    return {
      action: "headers",
      headers,
      config: context.config,
      changed: false,
    };
  }
  function buildWorkerUrl(workerUrl, clientKey, url, params) {
    let query = [
      `ck=${encodeURIComponent(clientKey)}`,
      `target=${encodeURIComponent(url)}`,
    ];
    for (let [key, value] of Object.entries(params)) {
      query.push(`${key}=${encodeURIComponent(String(value))}`);
    }
    return `${workerUrl}?${query.join("&")}`;
  }

  // initplayback: if the request was encrypted with the cached client key, hand it to the author's
  // Cloudflare Worker (which receives the clientKey and target URL). Otherwise answer with an empty
  // body so the app falls back to v1/player, and drop the stale cached key.
  function handleInitPlayback(context) {
    let keyConfig = context.config[context.platformKey];
    let clientKey = keyConfig?.clientKey;
    let encryptKey = keyConfig?.encryptKey;
    if (encryptKey && clientKey && context.bodyBytes != null) {
      let requestClientKey = OnesieRequest.fromBinary(context.bodyBytes)
        .encryptedInnertubeRequest?.encryptedClientKey;
      if (
        requestClientKey &&
        bytesEqual(requestClientKey, base64decode(encryptKey))
      ) {
        return {
          action: "redirect",
          redirectUrl: buildWorkerUrl(
            context.workerUrl,
            clientKey,
            context.url,
            context.params,
          ),
          config: context.config,
          changed: false,
        };
      }
    }
    return {
      action: "empty",
      config: context.config,
      changed: deleteCachedKey(context.config, context.platformKey),
    };
  }
  function routeRequest(context) {
    if (context.url.includes("log_event")) {
      return handleLogEvent(context);
    }
    if (context.url.includes("initplayback")) {
      return handleInitPlayback(context);
    }
    return {
      action: "exit",
      config: context.config,
      changed: false,
    };
  }
  var import_fast_text_encoding29 = __toESM(require_fast_text_encoding(), 1);
  var import_fast_text_encoding30 = __toESM(require_fast_text_encoding(), 1);

  // ---- cross-client env wrapper (Surge / Quantumult X / Loon) ----
  var Client = class {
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
      if (!Client.instances[platform]) {
        Client.instances[platform] = Client.classNames[platform](
          name,
          platform,
          options,
        );
      }
      return Client.instances[platform];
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
  var BaseClient = Client;
  __publicField(BaseClient, "instances", {});
  __publicField(BaseClient, "classNames", {
    QuanX: (e, t, r) => new QuanX(e, t, r),
    Surge: (e, t, r) => new Surge(e, t, r),
    Loon: (e, t, r) => new Loon(e, t, r),
  });
  var SurgeClient = class extends BaseClient {
    getFn(target, key, receiver) {
      let mappedKey = SurgeClient.clientAdapter[key] || key;
      return super.getFn(target, mappedKey, receiver);
    }
    setFn(target, key, value, receiver) {
      let mappedKey = SurgeClient.clientAdapter[key] || key;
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
        let payload = bodyBytes ?? body;
        let isBinary = payload instanceof Uint8Array;
        $httpClient[method.toLowerCase()](
          {
            ...rest,
            body: payload,
            "binary-mode": isBinary,
          },
          (d, I, y) => {
            if (d) {
              reject(d);
            }
            let m = isBinary ? "bodyBytes" : "body";
            resolve({
              status: I.status ?? I.statusCode,
              headers: I.headers,
              [m]: y,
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
  var Surge = SurgeClient;
  __publicField(Surge, "clientAdapter", {
    bodyBytes: "body",
  });
  var QuanXClient = class extends BaseClient {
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
      let mappedKey = QuanXClient.clientAdapter[key] || key;
      let value = super.getFn(target, mappedKey, receiver);
      if (key === "bodyBytes") {
        value = QuanXClient.transferBodyBytes(value, "Uint8Array");
      }
      return value;
    }
    setFn(target, key, value, receiver) {
      let mappedKey = QuanXClient.clientAdapter[key] || key;
      let convertedValue = value;
      if (key === "bodyBytes") {
        convertedValue = QuanXClient.transferBodyBytes(
          convertedValue,
          "Uint8Array",
        );
      }
      return super.setFn(target, mappedKey, convertedValue, receiver);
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
        let options = {
          url: "",
          method: "GET",
        };
        for (let [i, s] of Object.entries(request)) {
          switch (i) {
            case "id":
              options.sessionIndex = s;
              break;
            case "bodyBytes":
              options.bodyBytes = QuanXClient.transferBodyBytes(
                s,
                "ArrayBuffer",
              );
              break;
            default:
              options[i] = s;
          }
        }
        if (request.bodyBytes) {
          delete options.body;
        }
        $task.fetch(options).then((i) => {
          let s = {
            status: 200,
            headers: {},
          };
          for (let [o, a] of Object.entries(i)) {
            switch (o) {
              case "sessionIndex":
                s.id = a;
                break;
              case "bodyBytes":
                s.bodyBytes = QuanXClient.transferBodyBytes(a, "Uint8Array");
                break;
              case "statusCode":
                s.status = a;
                break;
              default:
                s[o] = a;
            }
          }
          resolve(s);
        });
      });
    }
    done(result) {
      let response = result.response ?? result;
      let converted = {};
      for (let [key, value] of Object.entries(response)) {
        switch (key) {
          case "status":
            converted.status = `HTTP/1.1 ${value}`;
            break;
          case "bodyBytes":
            converted.bodyBytes = QuanXClient.transferBodyBytes(
              value,
              "ArrayBuffer",
            );
            break;
          default:
            converted[key] = value;
        }
      }
      $done(converted);
    }
  };
  var QuanX = QuanXClient;
  __publicField(QuanX, "clientAdapter", {
    id: "sessionIndex",
    status: "statusCode",
  });
  var Loon = class extends Surge {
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
  var import_fast_text_encoding31 = __toESM(require_fast_text_encoding(), 1);

  // ---- app entry ----
  var STORE_KEYS = {
    config: "YouTubeConfig",
    advertiseInfo: "YouTubeAdvertiseInfo",
  };
  var PLATFORM_KEYS = {
    music: "youtubeMusic",
    video: "youtube",
  };
  var WORKER_URL = "https://init-stream.maasea.workers.dev/";
  var client = BaseClient.getInstance("YouTube");
  function isYouTubeMusic() {
    return (
      client.request.headers["user-agent"] ??
      client.request.headers["User-Agent"]
    ).includes("music");
  }
  function getPlatformKey() {
    if (isYouTubeMusic()) {
      return PLATFORM_KEYS.music;
    }
    return PLATFORM_KEYS.video;
  }
  var import_fast_text_encoding32 = __toESM(require_fast_text_encoding(), 1);
  function getArgs() {
    return client.decodeParams({
      captionLang: "off",
      blockUpload: true,
      blockImmersive: true,
      blockShorts: false,
    });
  }
  var import_fast_text_encoding33 = __toESM(require_fast_text_encoding(), 1);
  function loadKeyConfig() {
    return client.getJSON(STORE_KEYS.config) ?? {};
  }
  function saveKeyConfig(config) {
    client.debug(`saveKeyConfig: ${JSON.stringify(config)}`);
    client.setJSON(config, STORE_KEYS.config);
  }
  function main() {
    let result = routeRequest({
      url: client.request.url,
      headers: client.request.headers,
      bodyBytes: client.request.bodyBytes,
      config: loadKeyConfig(),
      params: getArgs(),
      platformKey: getPlatformKey(),
      workerUrl: WORKER_URL,
    });
    if (result.changed) {
      saveKeyConfig(result.config);
    }
    switch (result.action) {
      case "headers":
        client.debug(
          "log_event: 剥离 content-encoding 头，并按缓存状态决定是否删 hot-hash 头",
        );
        client.done({
          headers: result.headers,
        });
        break;
      case "redirect":
        client.debug("initplayback: 命中缓存 key，重定向到 Worker 处理 UMP");
        $done({
          url: result.redirectUrl,
        });
        break;
      case "empty":
        client.debug(
          "initplayback: encryptedClientKey 与缓存不一致，退回 v1/player 并清缓存",
        );
        $done({
          response: {
            status: 200,
            headers: {
              "Content-Type": "text/plain",
            },
            body: new Uint8Array(),
          },
        });
        break;
      default:
        client.exit();
    }
  }
  main();
})();
