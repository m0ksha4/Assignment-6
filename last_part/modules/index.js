const express=require("express")
const { connectionDB,querys } = require("../DB/connection")
const app=express()
const port=3000
connectionDB()
querys()
app.listen(port,()=>{
    console.log("Application run on port ",port);
    
})