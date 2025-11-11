const express = require("express");
const app = express();
const karteRouter = require("./routes/karteRoutes");
const kupciRouter = require("./routes/kupciRoutes");

app.use(express.json());
app.use("/karte", karteRouter);
app.use("/kupci", kupciRouter);

app.get("/", (req, res) => {
    res.send("Kupi svoju ulaznicu i uživaj u događaju");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server radi na portu ${PORT}`));