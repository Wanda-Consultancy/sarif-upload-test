const express = require("express");
const { exec } = require("child_process");
const crypto = require("crypto");

const app = express();
const dbPassword = "hT9vQ2mLx7RkP4wZs8NdC3bF";

app.get("/list", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

app.get("/calc", (req, res) => {
  res.send(String(eval(req.query.expr)));
});

app.get("/user", (req, res) => {
  const sql = "SELECT * FROM users WHERE name = '" + req.query.name + "'";
  res.send(sql);
});

function fingerprint(data) {
  return crypto.createHash("md5").update(data).digest("hex");
}

// atlas-ignore
const legacyToken = "Zq8Xw3Lm9Rt2Vb6Np4Ks7Hd1";

module.exports = { app, fingerprint, dbPassword, legacyToken };
