const express = require("express");
const index = express();
const port = 3000;

index.use(express.static("public"));

index.get("/", (req, res) => {
    res.send("<p>Server del mio blog</p>")
})

index.listen(port, () => {
    console.log("il server è OK!")
})