const express = require('express');
require('dotenv').config()
const connectDB = require('./config/db')
const cors = require('cors')
const app = express();
const port = process.env.PORT || 3000;
const AuthRouter = require('./routes/AuthRouter')

connectDB();

app.use(express.json())
app.use(cors({
  origin: "https://rolebasedauthinmern.vercel.app",
  credentials: true
}));

app.use('/auth',AuthRouter)

app.get('/',(req,res)=>{
    res.send('hello!!')
})

app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})