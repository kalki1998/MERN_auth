import React from 'react'
import { Link } from 'react-router-dom'
 'react-router-dom'
const Home = () => {
  return (
    <div>
        <Link to='/register'><button style={{backgroundColor:"green",color:"white"}}>register</button></Link>
    </div>
  )
}

export default Home