//import express from 'express'

const express = require('express');
let  server = express();
server.get('/',(req,res)=>{
    res.join('Hello World from server1');
}) ;

console.log(5000,()=>{
    console.log('Server is running on port 3000');
});
