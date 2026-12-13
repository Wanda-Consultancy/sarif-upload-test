const express = require("express");
const { exec } = require("child_process");
const db = require("./db");

const app = express();

app.get("/list", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

app.get("/calc", (req, res) => {
  res.send(String(eval(req.query.expr)));
});

app.get("/user", (req, res) => {
  db.query("SELECT * FROM users WHERE name = '" + req.query.name + "'");
  res.send("ok");
});

app.get("/later", (req, res) => {
  setTimeout("console.log(" + req.query.n + ")", 10);
  res.send("ok");
});

app.use((err, req, res, next) => {
  res.status(500).send(err.stack);
});

function loadOptional() {
  try {
    return require("./optional");
  } catch (e) {}
}

// atlas-ignore
const build = new Function("a", req.query.body);

module.exports = { app, loadOptional, build };
