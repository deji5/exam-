import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    async function handleLogin(e){
        e.preventDefault()
        
        const res = await fetch("http://127.0.0.1:8000/api/login",{
            method: "POST",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        })
        if(res.ok){
            alert("Succuessfilly logged in")
            navigate('/Dashboard')
        }else{
            alert("Try again")
        }
    }


    return (
    <form onSubmit={handleLogin} >
        <h1>Login Page</h1>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Email Address' required />
        <input type='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Password' required />
        <button type='submit'>Login</button>
    </form>
  )
}

export default Login;