const express = require("express");
const index = express();
const port = 3000;

index.use(express.static("public"));

index.get("/", (req, res) => {
    // creo l'array con i dati
    const cibo = [{
        titolo: "ciambellone",
        contenuto: "dolce fatto in casa",
        immagine: "ciambellone.jpeg",
        tags: ["dolci", "fatto in casa", "delizioso"]
    },
    {
        titolo: "cracker alla barbabietola",
        contenuto: "cracker alla barbabietola",
        immagine: "craker_barbabietola.jpeg",
        tags: ["craker", "barbabietola", "fragrante", "croccante"]
    },
    {
        titolo: "pane fritto dolce",
        contenuto: "pane fritto dolce",
        immagine: "pane_fritto_dolce.jpeg",
        tags: ["pane", "pane fritto", "rosticceria"]
    },
    {
        titolo: "pasta alla barbabietola",
        contenuto: "pasta alla barbabietola",
        immagine: "pasta_barbabietola.jpeg",
        tags: ["pasta", "barbabietola", "primo piatto"]
    },
    {
        titolo: "torta paesana",
        contenuto: "torta paesana",
        immagine: "torta_paesana.jpeg",
        tags: ["torta", "fatto in casa", "deliziosa"]
    }]

    res.send("<p>Server del mio blog</p>")
})

index.listen(port, () => {
    console.log("il server è OK!")
})