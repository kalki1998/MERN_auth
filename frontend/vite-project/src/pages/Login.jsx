import React, { useState } from 'react'
import axios from 'axios'
const Login = () => {
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')
  async function login() {
    try{
      const res=await axios.post('http://localhost:3000/api/login',{email,password})
      setMsg('login success')
      console.log(res.data);
      
    }catch(err){
      console.log(err);
      setMsg('invalid credentials')
    }
  }
  return (
    <div>
      <h1>{msg}</h1>
      <input type="text" placeholder='email' onChange={(e)=>{setEmail(e.target.value)}} />
      <input type="text" placeholder='password' onChange={(e)=>{setPassword(e.target.value)}} />
      <button onClick={login}>login</button>
    </div>
  )
}

export default Login