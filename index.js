import express from "express";
const app = express();

app.use(express.static("public"));
app.use(express.json())


let items = [

    {
        name : "Purple Delight",
        price : 400.00,
        img : "purpleDelight.png"
    },
    {
        name : "Golden Wedding",
        price : 550.00,
        img : "goldenWedding.png"
    },
    {
        name : "One Piece",
        price : 450.00,
        img : "onePiece.png"
    },
    {
        name : "Pink Golden-Dot",
        price : 500.00,
        img : "pinkGoldenDot.png"
    },
    {
        name : "Vanilla Choco Drip",
        price : 350.00,
        img : "vanillaChocoDrip.png"
    }
]


app.get("/", (req, res) => {
    res.render("index.ejs", {items : items});
})

app.listen(3000, () => {
    console.log("listening on port 3120");

})