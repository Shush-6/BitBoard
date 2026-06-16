//for extracting contest api, im using clist api
const express = require("express");
const axios = require("axios");
const app = express();
const USERNAME  = "suhawani110";
const API_KEY = "278e65142c5adaa56b1657ceb8e9beee97e66dbb";
app.get('/api/contests',async(req,res)=>{
    try{
        const response = await axios.get(
            "https://clist.by/api/v2/contest/",
            {
                headers:{
                    Authorization: `ApiKey ${USERNAME}:${API_KEY}`,
                },
                params:{
                    limit: 100,
                    start_gt: now,
                },
            }
        );
        const allContest = response.data.objects;
        const now = new Date();
        if(req.query.filter==='Upcoming'){
        const upcoming = allContest.filter(c => new Date(c.start)>now);
       return res.json(upcoming);
        }
        else if(req.query.filter==='Past'){
        const finished = allContest.filter(c => new Date(c.end)<now);
       return res.json(finished);
        }
   
  res.json(allContest);
    
    }catch(error){
        res.status(500).send("Fetching error");
    }
});
app.listen(8000,()=>
console.log("Port running on 8000")
);

//for extracting api for internships 
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://internships-api.p.rapidapi.com/active-jb-7d',
  headers: {
    'x-rapidapi-key': 'abe3394460mshcd5439cce9c73b9p1bf26ajsn8893d54e4669',
    'x-rapidapi-host': 'internships-api.p.rapidapi.com'
  }
};

try {
    const response = await axios.request(options);
    console.log(response.data);
} catch (error) {
    console.error(error);
}