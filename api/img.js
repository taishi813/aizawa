"use strict";
/*
 * /api/img?u=<host>/<path>.jpg — image relay for intervalues hosts that
 * only serve http (intervalues3/4/7/g drop https connections). An https
 * page cannot load http images (mixed content), so this fetches the http
 * original server-side and returns it over https.
 * Only intervalues*.com jpg paths are allowed.
 */
const http = require("http");

module.exports = function handler(req, res) {
  const u = (req.query && req.query.u) || "";
  const m = /^(intervalues[a-z0-9]*\.com)\/([a-z0-9]\/[a-z0-9_]+\.jpg)$/i.exec(u);
  if (!m) {
    res.statusCode = 400;
    res.end("bad request");
    return;
  }
  const upstream = http.get(
    {
      host: m[1],
      path: "/" + m[2],
      headers: { "User-Agent": "Mozilla/5.0" },
      timeout: 15000,
    },
    (up) => {
      if (up.statusCode !== 200) {
        up.resume();
        res.statusCode = 502;
        res.end("upstream " + up.statusCode);
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", up.headers["content-type"] || "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=604800");
      up.pipe(res);
    }
  );
  upstream.on("timeout", () => upstream.destroy(new Error("timeout")));
  upstream.on("error", () => {
    if (!res.headersSent) {
      res.statusCode = 502;
      res.end("upstream error");
    } else {
      res.end();
    }
  });
};
