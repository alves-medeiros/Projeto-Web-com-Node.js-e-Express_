const dotenv = require("dotenv");
dotenv.config();

const express = require("express");

const path = require("path");

const cps = express();

const PORT = process.env.PORT;

cps.listen(PORT, function() {
    console.log(`Rodando em http://localhost:${PORT}`);
});


const publicPath = path.join(__dirname, "public");
const pagesPath = path.join(publicPath, "pages");

cps.use("/assets", express.static(path.join(publicPath, "assets")));

cps.get("/", function(_req, res) {
    res.sendFile(path.join(pagesPath, "index.html"));
});
cps.get("/login", function(_req, res) {
    res.sendFile(path.join(pagesPath, "login.html"));
});
cps.get("/cadastro", function(_req, res) {
    res.sendFile(path.join(pagesPath, "cadastro.html"));
});

cps.use(function(_req, res) {
    res.status(404).sendFile(path.join(pagesPath, "404.html"));
});