const express = require("express");
const app = express();
app.get('/api/contest',async (req,res)=>{
    const data = await allcontest();
    res.json(data);
});
app