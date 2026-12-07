import React from 'react'
import {useNavigate} from "react-router";

function LoginForm() {
  const navigate=useNavigate()
  function handleLogin(e){
    e.preventDefault();
    console.log("login");
    navigate("/dashboard");
  }
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <label htmlFor="name">Username : </label>
        <input type="" name="username" id="name" />
        <br />
         <label htmlFor="password">Password : </label>
        <input type="" name="password" id="password" />
        <br />
         
        <button >Login</button>
      </form>
    </div>
  )
}

export default LoginForm