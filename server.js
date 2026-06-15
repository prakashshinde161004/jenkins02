const express = require("express");

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Jenkins Learning Project");
});

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});