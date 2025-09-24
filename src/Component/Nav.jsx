import React from 'react'
import {Link} from "react-router-dom"

const Nav = () => {
  const auth =JSON.parse(localStorage.getItem("user"))
  // console.log(`auth: ${auth[0].name}`)
  return (
    <div><div className="nav">
        
        <ul>{auth&&<> <li>  {auth[0].name}</li>
            
            <li >   <Link to="/">Home</Link> </li>
              <li >   <Link to="/about">About</Link> </li>
                   <li  onClick={()=>{  localStorage.clear("user")}}>   <Link to="/signup"   >logout</Link> </li></>}
         
                <li >   <Link to="/signup">Signup</Link> </li>
                  <li >   <Link to="/signin">Signin</Link> </li>
            
            </ul></div></div>
  )
}

export default Nav