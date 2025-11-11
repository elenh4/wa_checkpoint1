const express = require("express");
const router= express.Router();
const {kupci , karte}= require("../data/data");

router.get("/", (req, res)=>{
    res.json(kupci);
});

router.get("/:id",(req,res)=> {
    const kupac=kupci.find(k=> k.id===parseInt(req.params.id));
    kupac? res.json(kupac):res.status(404).send("Kupac nije pronađen");
});

router.get("/:id/karte", (req,res)=> {
    const kupacId =parseInt(req.params.id);
    const kupljeneKarte=karte.filter(k=> k.kupacId===kupacId);
    kupljeneKarte.length> 0
        ? res.json(kupljeneKarte)
        : res.status(404).send("Kupac nije kupio nijednu kartu");
})


router.post("/",(req,res)=> {
    const{ime , prezime, email}=req.body;
    if(!ime || !prezime|| !email ){
        return res.status(400).send("Sva polja mojaru biti ispunjena")
    }

    const noviKupac= {id: kupci.length +1, ime, prezime, email};
    kupci.push(noviKupac);
    res.status(201).json(noviKupac);
});


router.put("/:id", (req, res) => {
    const index = kupci.findIndex(k => k.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Kupac nije pronađen");
    const { ime, prezime, email } = req.body;
    kupci[index] = { id: parseInt(req.params.id), ime, prezime, email };
    res.json(kupci[index]);
});

router.patch("/:id", (req, res) => {
    const kupac = kupci.find(k => k.id === parseInt(req.params.id));
    if (!kupac) return res.status(404).send("Kupac nije pronađen");

    Object.assign(kupac, req.body);
    res.json(kupac);
});

router.delete("/:id", (req, res) => {
    const index = kupci.findIndex(k => k.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Kupac nije pronađen");

    const deleted = kupci.splice(index, 1);
    res.json(deleted[0]);
});

module.exports = router;