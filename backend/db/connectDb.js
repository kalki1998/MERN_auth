require('dotenv').config()
const mongoose=require('mongoose')

const connectdb=()=>{
    try{
        mongoose.connect(process.env.Mongo)
        console.log('db connected');
}
catch(err){
    console.log(err.message);
}}

module.exports=connectdb