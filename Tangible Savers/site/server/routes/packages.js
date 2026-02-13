const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

router.get('/packages', (req,res)=>{
  try{
    const data = fs.readFileSync(path.join(__dirname,'..','..','data','packages.json'),'utf8');
    const list = JSON.parse(data);
    res.json(list);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Failed to load packages'});
  }
});

module.exports = router;