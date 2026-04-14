const express=require('express');
const mongoose = require('mongoose');
const user=require('./routes/employeeRoute');
const app =express();
const port=5000
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/employeedb')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))

app.get('/about',(req,res)=>{
    res.send("about");
})


app.use('/api',user);


app.listen(port,()=>{
    console.log("server running in port 5000");
})
