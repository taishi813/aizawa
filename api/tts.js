"use strict";
/*
 * /api/tts — Microsoft Edge neural TTS (read aloud endpoint), no API key.
 * POST { text: string, voice?: string } -> audio/mpeg
 *
 * Implements the Edge readaloud WebSocket protocol directly with Node
 * built-ins only (tls + crypto), including the Sec-MS-GEC v2 token
 * (<16 hex CS64>-<64 hex salted SHA-256>) required since Oct 2026.
 * Token algorithm ported from the open-source edge-tts / node-edge-tts
 * implementations (MIT). The trusted client token is a public protocol
 * constant shipped inside every Edge installation, not a secret.
 *
 * This is an unofficial endpoint; if Microsoft changes it again this may
 * start failing, in which case the page falls back to speechSynthesis.
 */
const tls = require("tls");
const net = require("net");
const crypto = require("crypto");

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const CHROMIUM_FULL_VERSION = "143.0.3650.75";
const SEC_MS_GEC_VERSION = "2-" + CHROMIUM_FULL_VERSION;
const HOST = "speech.platform.bing.com";
const BASE_PATH = "/consumer/speech/synthesize/readaloud/edge/v1";

// Verified against the endpoint's voices/list: Nanami is the only
// ja-JP female neural voice Edge read aloud offers.
const VOICES = {
  "ja-JP-NanamiNeural": true,
};
const DEFAULT_VOICE = "ja-JP-NanamiNeural";

/* ---------------- Sec-MS-GEC v2 token ---------------- */

const PREFIX = Buffer.from(
  "Copyright (C) Microsoft Corporation. All rights reserved.",
  "ascii"
);
const COEFFICIENTS = [
  [0xe82e91b1, 0xb32700d0], [0x44de24c6, 0x88dff51d],
  [0x3beb65bc, 0x29514038], [0xc89c5933, 0xb328cbdf],
  [0x8d1ec211, 0xd405b4d5], [0x314ef5d5, 0x26e55f3c],
  [0xe92491b1, 0x607801c6], [0xf0a5b9d5, 0x82b2c1fb],
  [0x06064cf3, 0xfa51a3da], [0xda79fa60, 0x207cc464],
  [0xbed20560, 0x3c3c74f3], [0x89f9c9f8, 0xd2d14b61],
  [0x35fa38c6, 0xbb04a2c1], [0xcb49e3c6, 0xc5626167],
];
const mul = Math.imul;
const rol16 = (x) => ((x << 16) | (x >>> 16)) >>> 0;
const u32 = (x) => x >>> 0;

function cs64Digest(data, shaDigest) {
  const keyA = u32(shaDigest.readUInt32LE(0) | 1);
  const keyB = u32(shaDigest.readUInt32LE(4) | 1);
  const factors = [u32(mul(keyA, 0x82893933)), u32(mul(keyB, 0x82893933))];
  const terms = COEFFICIENTS.map(([c], i) => u32(mul(c, factors[i % 2])));
  const offsets = COEFFICIENTS.map(([, o]) => o);

  // data prefixed with one zero byte, padded to an even number of LE words
  const prefixed = Buffer.concat([Buffer.from([0]), data]);
  const wordCount = Math.ceil(prefixed.length / 4 / 2) * 2;
  const padded = Buffer.alloc(wordCount * 4);
  prefixed.copy(padded);
  for (let i = 0; i < wordCount; i++) {
    const word = padded.readUInt32LE(i * 4);
    let term = mul(word, i % 2 === 0 ? keyA : keyB);
    let offset = mul(rol16(word), i % 2 === 0 ? 0xef0569fb : 0xc31713db);
    if (i === 0) {
      term = u32(term + mul(0xf2f90b1a, factors[0]));
      offset = u32(offset + 0x0b1a0000);
    }
    terms.push(u32(term));
    offsets.push(u32(offset));
  }

  let swapAcc = 0, swapLast = 0, state = 0, acc = 0;
  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i], y = terms[i + 1];
    let t = rol16(u32(offsets[i] + x));
    let q = mul(t, 0x76f50f34);
    swapAcc = u32(swapAcc + u32(mul(rol16(q), 0xc3efea97) + q));
    t = rol16(u32(offsets[i + 1] + y));
    q = mul(t, 0x1881ce3c);
    swapLast = u32(mul(rol16(q), 0x35bd1ec9) + q);
    swapAcc = u32(swapAcc + swapLast);

    state = u32(mul(state, keyA) + x);
    for (const k of [0xcf98b111, 0x87085b9f, 0x12ceb96d, 0x257e1d83]) {
      state = u32(mul(rol16(state), k));
    }
    acc = u32(acc + state);

    t = u32(mul(state, keyB) + y);
    t = u32(mul(rol16(t), 0xa27416f5));
    t = u32(mul(rol16(t), 0xd38396ff));
    state = u32(mul(rol16(u32(mul(rol16(t), 0x7c932b89))), 0xbfa49f69));
    acc = u32(acc + state);
  }
  const result = Buffer.alloc(8);
  result.writeUInt32LE(u32(swapLast ^ state), 0);
  result.writeUInt32LE(u32(swapAcc ^ acc), 4);
  return result;
}

let clockSkewSeconds = 0;
function generateSecMsGec(unixSeconds) {
  const secs =
    (unixSeconds === undefined
      ? Math.floor(Date.now() / 1000) + clockSkewSeconds
      : Math.floor(unixSeconds)) + 11644473600;
  const rounded = secs - (secs % 300);
  const ticks = BigInt(rounded) * 10000000n;
  const data = Buffer.from(`${ticks}${TRUSTED_CLIENT_TOKEN}`, "ascii");
  const sha = crypto
    .createHash("sha256")
    .update(PREFIX)
    .update(data)
    .digest();
  const cs64 = cs64Digest(data, sha);
  return (
    cs64.toString("hex").toUpperCase() +
    "-" +
    sha.toString("hex").toUpperCase()
  );
}

/* ---------------- minimal WebSocket client ---------------- */

function encodeFrame(opcode, payload) {
  const mask = crypto.randomBytes(4);
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[1] = 0x80 | len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[1] = 0x80 | 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[1] = 0x80 | 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  header[0] = 0x80 | opcode;
  const masked = Buffer.alloc(len);
  for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i % 4];
  return Buffer.concat([header, mask, masked]);
}

function edgeTimestamp() {
  // Same shape edge-tts sends, e.g. "Mon Dec 28 2026 09:58:00 GMT+0000 (Coordinated Universal Time)"
  const d = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const p = (n) => String(n).padStart(2, "0");
  return (
    `${days[d.getUTCDay()]} ${months[d.getUTCMonth()]} ${p(d.getUTCDate())} ` +
    `${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} ` +
    `GMT+0000 (Coordinated Universal Time)`
  );
}

function escapeXml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function synthesizeOnce(text, voice) {
  return new Promise((resolve, reject) => {
    const connectionId = crypto.randomUUID().replace(/-/g, "");
    const path =
      `${BASE_PATH}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}` +
      `&ConnectionId=${connectionId}` +
      `&Sec-MS-GEC=${generateSecMsGec()}` +
      `&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}`;
    const muid = crypto.randomBytes(16).toString("hex").toUpperCase();
    const wsKey = crypto.randomBytes(16).toString("base64");
    const major = CHROMIUM_FULL_VERSION.split(".")[0];

    let socket;
    const onTlsReady = () => {
        socket.write(
          `GET ${path} HTTP/1.1\r\n` +
            `Host: ${HOST}\r\n` +
            `Upgrade: websocket\r\n` +
            `Connection: Upgrade\r\n` +
            `Sec-WebSocket-Key: ${wsKey}\r\n` +
            `Sec-WebSocket-Version: 13\r\n` +
            `Origin: chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold\r\n` +
            `User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${major}.0.0.0 Safari/537.36 Edg/${major}.0.0.0\r\n` +
            `Pragma: no-cache\r\n` +
            `Cache-Control: no-cache\r\n` +
            `Accept-Encoding: gzip, deflate, br, zstd\r\n` +
            `Accept-Language: en-US,en;q=0.9\r\n` +
            `Cookie: muid=${muid};\r\n` +
            `\r\n`
        );
    };

    let settled = false;
    const fail = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (socket) socket.destroy();
      reject(err);
    };
    const timer = setTimeout(
      () => fail(new Error("edge tts timeout")),
      25000
    );

    // Direct TLS, or via an HTTP CONNECT proxy when https_proxy is set
    // (some sandboxes require egress through a proxy; Vercel does not).
    const connectTls = () =>
      new Promise((res, rej) => {
        const proxyUrl =
          process.env.https_proxy || process.env.HTTPS_PROXY || "";
        if (!proxyUrl) {
          const s = tls.connect(
            {
              host: HOST,
              port: 443,
              servername: HOST,
              ALPNProtocols: ["http/1.1"],
            },
            () => res(s)
          );
          s.once("error", rej);
          return;
        }
        let u;
        try {
          u = new URL(proxyUrl);
        } catch (_) {
          rej(new Error("bad https_proxy"));
          return;
        }
        const raw = net.connect(
          Number(u.port) || 3128,
          u.hostname,
          () => {
            let auth = "";
            if (u.username) {
              auth =
                "Proxy-Authorization: Basic " +
                Buffer.from(
                  decodeURIComponent(u.username) +
                    ":" +
                    decodeURIComponent(u.password || "")
                ).toString("base64") +
                "\r\n";
            }
            raw.write(
              `CONNECT ${HOST}:443 HTTP/1.1\r\nHost: ${HOST}:443\r\n${auth}\r\n`
            );
          }
        );
        raw.once("error", rej);
        let head = Buffer.alloc(0);
        const onData = (chunk) => {
          head = Buffer.concat([head, chunk]);
          const idx = Math.max(
            head.indexOf("\r\n\r\n"),
            head.indexOf("\n\n")
          );
          if (idx < 0) return;
          raw.removeListener("data", onData);
          const status = head.slice(0, idx).toString("utf8").split("\r\n")[0];
          if (!/ 200 /.test(status)) {
            rej(new Error("proxy CONNECT failed: " + status));
            raw.destroy();
            return;
          }
          const s = tls.connect(
            { socket: raw, servername: HOST, ALPNProtocols: ["http/1.1"] },
            () => res(s)
          );
          s.once("error", rej);
        };
        raw.on("data", onData);
      });

    connectTls()
      .then((connected) => {
        socket = connected;
        socket.on("error", fail);
        socket.on("data", onSocketData);
        onTlsReady();
      })
      .catch(fail);

    let buffer = Buffer.alloc(0);
    let upgraded = false;
    const audioChunks = [];
    let fragmentOpcode = -1;
    let fragmentParts = [];

    function sendConfigAndSsml() {
      const ts = edgeTimestamp();
      const config =
        `X-Timestamp:${ts}\r\n` +
        `Content-Type:application/json; charset=utf-8\r\n` +
        `Path:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: {
                  sentenceBoundaryEnabled: "false",
                  wordBoundaryEnabled: "false",
                },
                outputFormat: "audio-24khz-48kbitrate-mono-mp3",
              },
            },
          },
        });
      const requestId = crypto.randomUUID().replace(/-/g, "");
      const ssml =
        `X-RequestId:${requestId}\r\n` +
        `Content-Type:application/ssml+xml\r\n` +
        `X-Timestamp:${ts}Z\r\n` +
        `Path:ssml\r\n\r\n` +
        `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='ja-JP'>` +
        `<voice name='${voice}'><prosody pitch='+8Hz' rate='+4%' volume='+0%'>` +
        escapeXml(text) +
        `</prosody></voice></speak>`;
      socket.write(encodeFrame(0x1, Buffer.from(config, "utf8")));
      socket.write(encodeFrame(0x1, Buffer.from(ssml, "utf8")));
    }

    function handleMessage(opcode, payload) {
      if (opcode === 0x2) {
        // binary: 2-byte BE header length, headers, then audio bytes
        if (payload.length < 2) return;
        const headerLen = payload.readUInt16BE(0);
        const header = payload.slice(2, 2 + headerLen).toString("utf8");
        if (/Path:audio/i.test(header)) {
          audioChunks.push(payload.slice(2 + headerLen));
        }
      } else if (opcode === 0x1) {
        const msg = payload.toString("utf8");
        if (/Path:turn\.end/i.test(msg)) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          try {
            socket.write(encodeFrame(0x8, Buffer.alloc(0)));
          } catch (_) {}
          socket.end();
          const audio = Buffer.concat(audioChunks);
          if (audio.length === 0) reject(new Error("edge tts: no audio"));
          else resolve(audio);
        }
      }
    }

    const onSocketData = (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (!upgraded) {
        const idx = buffer.indexOf("\r\n\r\n");
        if (idx < 0) return;
        const head = buffer.slice(0, idx).toString("utf8");
        const statusLine = head.split("\r\n")[0] || "";
        if (!/ 101 /.test(statusLine)) {
          const dateMatch = head.match(/^date:\s*(.+)$/im);
          const err = new Error("edge tts handshake: " + statusLine);
          err.statusLine = statusLine;
          err.serverDate = dateMatch ? dateMatch[1].trim() : null;
          fail(err);
          return;
        }
        upgraded = true;
        buffer = buffer.slice(idx + 4);
        sendConfigAndSsml();
      }
      // parse frames
      for (;;) {
        if (buffer.length < 2) return;
        const fin = (buffer[0] & 0x80) !== 0;
        const opcode = buffer[0] & 0x0f;
        const masked = (buffer[1] & 0x80) !== 0;
        let len = buffer[1] & 0x7f;
        let offset = 2;
        if (len === 126) {
          if (buffer.length < offset + 2) return;
          len = buffer.readUInt16BE(offset);
          offset += 2;
        } else if (len === 127) {
          if (buffer.length < offset + 8) return;
          len = Number(buffer.readBigUInt64BE(offset));
          offset += 8;
        }
        let maskKey = null;
        if (masked) {
          if (buffer.length < offset + 4) return;
          maskKey = buffer.slice(offset, offset + 4);
          offset += 4;
        }
        if (buffer.length < offset + len) return;
        let payload = buffer.slice(offset, offset + len);
        buffer = buffer.slice(offset + len);
        if (maskKey) {
          payload = Buffer.from(payload);
          for (let i = 0; i < payload.length; i++) {
            payload[i] ^= maskKey[i % 4];
          }
        }
        if (opcode === 0x9) {
          socket.write(encodeFrame(0x0a, payload));
          continue;
        }
        if (opcode === 0x8) {
          if (audioChunks.length && !settled) {
            settled = true;
            clearTimeout(timer);
            socket.end();
            resolve(Buffer.concat(audioChunks));
          } else {
            fail(new Error("edge tts: connection closed"));
          }
          return;
        }
        if (opcode === 0x0) {
          fragmentParts.push(payload);
          if (fin) {
            handleMessage(fragmentOpcode, Buffer.concat(fragmentParts));
            fragmentOpcode = -1;
            fragmentParts = [];
          }
        } else if (fin) {
          handleMessage(opcode, payload);
        } else {
          fragmentOpcode = opcode;
          fragmentParts = [payload];
        }
        if (settled) return;
      }
    };
  });
}

async function synthesize(text, voice) {
  try {
    return await synthesizeOnce(text, voice);
  } catch (err) {
    // 403 is usually clock skew: align to the server Date and retry once.
    if (err && err.serverDate) {
      const serverMs = Date.parse(err.serverDate);
      if (!Number.isNaN(serverMs)) {
        clockSkewSeconds = Math.round(serverMs / 1000 - Date.now() / 1000);
        return synthesizeOnce(text, voice);
      }
    }
    throw err;
  }
}

/* ---------------- HTTP handler ---------------- */

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      body = null;
    }
  }
  const text = body && typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    res.status(400).json({ error: "text is required" });
    return;
  }
  if (text.length > 800) {
    res.status(400).json({ error: "text too long" });
    return;
  }
  const voice =
    body && VOICES[body.voice] ? body.voice : DEFAULT_VOICE;
  try {
    const audio = await synthesize(text, voice);
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", audio.length);
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(audio);
  } catch (err) {
    res.status(502).json({
      error: "tts failed",
      detail: String((err && err.message) || err),
    });
  }
};

module.exports.synthesize = synthesize;
module.exports.generateSecMsGec = generateSecMsGec;
