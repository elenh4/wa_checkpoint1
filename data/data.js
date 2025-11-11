const karte =[
    {id: 1, naziv: "Koncert Iron Maiden-a", lokacija : "Arena Pula", datum: "2026-06-25", cijena: 100, dostupnost: 1200},
    {id: 2, naziv: "Jazz koncerti", lokacija: "Malo rimsko kazalište",datum: "2026-05-16", cijena: 20 , dostupnost : 250},
    {id: 3, naziv: "Techno Party", lokacija:"Sportska dvorana Poreč", datum: "2026-02-10", cijena:35 , dostupnost :500 },
    {id: 4, naziv: "Avatar III", lokacija:"Kino Pula" ,datum:"2025-12-20" , cijena:10 , dostupnost :20 },
    {id: 5, naziv: "INK predstava za djecu" , lokacija:"Pula" ,datum:"2026-01-5" , cijena: 5, dostupnost :75 }
];

const kupci=[
    {id: 1,ime: "Ana", prezime:"Anić ", email:"ana.anic@gmail.com"},
    {id: 2,ime: "Marko", prezime:"Horvatt", email:"marko.horvat@gmail.com"},
    {id: 3,ime: "Iva", prezime:"Ivić", email:"iva.ivic@gmail.com"},
    {id: 4,ime: "Mateo", prezime:"Marić", email:"mateo.maric@gmail.com"},
];
module.exports = { kupci, karte };