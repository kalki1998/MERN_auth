const express=require('express')
const app=express()
const userRoute=require('./router/userRouter')
const cors=require('cors')
const connectdb = require('./db/connectDb')

app.use(express.json())
app.use(cors())

connectdb()

app.use('/api',userRoute)
app.listen(3000,()=>{
    console.log("server started..");
})