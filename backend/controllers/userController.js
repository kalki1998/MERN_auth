const users=require('../models/userSchema')
const jwt=require('jsonwebtoken')
const argon=require('argon2')
const registerPage=async(req,res)=>{
    try{
        const {name,email,contact,password}=req.body
        console.log(req.body);
        const existingUser=await users.findOne({email})
        if(existingUser) return res.status(400).json({message:"user exist"})

            const hashedPassword=await argon.hash(password)
        const user=await new users({name,email,contact,password:hashedPassword})
        const savedUser=await user.save()
        res.status(200).json({message:"user registered",user:savedUser})

    }catch(err){
        res.status(401).json(err.message)
    }
    
}

const loginPage=async(req,res)=>{
    try{
        const{email,password}=req.body
        const user=await users.findOne({email})
        if(!user) return res.status(404).json({message:"user does not exist"})
            const isValid=await argon.verify(user.password,password)
        if(!isValid) return res.status(401).json({message:"invalid credentials"})
            //create jsonwebtoken or JWT
        const token=jwt.sign(
            {id:user.id,name:user.name},
            process.env.JWT_KEY,
            {expiresIn:"1h"}
        )
        res.status(200).json({message:"login successful",id:user._id,token})
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

const FindUser=async(req,res)=>{
    try{
        const findData=await users.findById(req.params.id)
        return res.status(200).json(findData)
    }catch(err){
        return res.status(500).json(err.message)
    }
}

module.exports={registerPage,loginPage,FindUser}