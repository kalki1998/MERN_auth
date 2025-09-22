import React from 'react'
import axios from 'axios'
import { useState } from 'react'
const Register =() => {
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [contact,setContact]=useState('')
    const [password,setPassword]=useState('')
    const [msg,setMsg]=useState('')

    async function signup() {
        try{
            const res=await axios.post('http://localhost:3000/api/register',{name,email,contact,password})
            console.log(res.data);
            setMsg("registration completed")
        }catch(err){
            console.log(err);
        }
    }
  return (
    <div>
        <h3>{msg}</h3>
        <input type="text" placeholder='name' onChange={(e)=>{setName(e.target.value)}} />
        <input type="text" placeholder='email' onChange={(e)=>{setEmail(e.target.value)}} />
        <input type="number" placeholder='contact' onChange={(e)=>{setContact(e.target.value)}} />
        <input type="text" placeholder='password' onChange={(e)=>{setPassword(e.target.value)}} />
        <button onClick={signup}>register</button>
    </div>
  )
}

export default Register