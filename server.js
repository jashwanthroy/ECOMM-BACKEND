const express = require("express")
const mongoose = require("mongoose")
const app = require("./app")

const connectionstring = process.env.CONNECTION_STRING
mongoose.connect(connectionstring).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(3020,()=>{
        console.log("Server Running on port 3020")
    })
}).catch((err)=>{
    console.error("Database Connection Failed:",err.message)
})