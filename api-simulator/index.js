const express = require('express');

const app = new express();

app.get("/health", (req,res) => {
    res.json({status: "ok"})
})

app.listen(4000, () => {
    console.log("Server running on port 4000")
})

