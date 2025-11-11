const express = require("express");
const router = express.Router();
const { karte } = require("../data/data");

router.get("/", (req, res) => {
    res.json(karte);
});

router.get("/:id", (req, res) => {
    const karta = karte.find(k => k.id === parseInt(req.params.id));
    karta ? res.json(karta) : res.status(404).send("Karta nije pronađena");
});

router.get("/lokacija/:lokacija", (req, res) => {
    const lokacija = req.params.lokacija.toLowerCase();
    const filtrirane = karte.filter(k => k.lokacija.toLowerCase() === lokacija);

    filtrirane.length > 0
        ? res.json(filtrirane)
        : res.status(404).send("Nema karata za tu lokaciju!");
});


router.post("/", (req, res) => {
    const { naziv, lokacija, datum, cijena, tip } = req.body;
    if (!naziv || !lokacija || !datum || !cijena) {
        return res.status(400).send("Polja naziv, lokacija, datum i cijena su obavezna!");
    }

    const novaKarta = {
        id: karte.length + 1,
        naziv,
        lokacija,
        datum,
        cijena: parseFloat(cijena),
        tip: tip || "koncert",
        dostupno: true
    };

    karte.push(novaKarta);
    res.status(201).json(novaKarta);
});


router.put("/:id", (req, res) => {
    const index = karte.findIndex(k => k.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Karta nije pronađena");

    const { naziv, lokacija, datum, cijena, tip, dostupno } = req.body;
    karte[index] = {
        id: parseInt(req.params.id),
        naziv,
        lokacija,
        datum,
        cijena,
        tip,
        dostupno
    };
    res.json(karte[index]);
});

router.patch("/:id", (req, res) => {
    const karta = karte.find(k => k.id === parseInt(req.params.id));
    if (!karta) return res.status(404).send("Karta nije pronađena");

    Object.assign(karta, req.body);
    res.json(karta);
});
router.patch("/:id/prodana", (req, res) => {
    const karta = karte.find(k => k.id === parseInt(req.params.id));
    if (!karta) return res.status(404).send("Karta nije pronađena");

    karta.dostupno = false;
    res.json({ message: "Karta je označena kao prodana", karta });
});


router.delete("/:id", (req, res) => {
    const index = karte.findIndex(k => k.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Karta nije pronađena");

    const deleted = karte.splice(index, 1);
    res.json(deleted[0]);
});
module.exports = router;