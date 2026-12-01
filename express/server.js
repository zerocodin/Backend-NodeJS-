const express = require('express')
const app = express()

app.use((req,res, next)=>{
    console.log('middleware running');
    next()
})

app.get('/', (req,res)=>{
    res.send("Hello from server")
})

app.get('/home', (req,res)=>{
    res.send("This is home page")
})

app.listen(3000, ()=>{
    console.log('server is running on port : 3000');
    
})