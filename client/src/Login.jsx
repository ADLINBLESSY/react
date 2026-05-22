import "./Login.css"
import { useState } from "react"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {

    if (
      username === "admin" &&
      password === "1234"
    ) {

      alert("Login Successful 🚀")

      window.location.href = "/dashboard"

    }

    else {

      alert("Invalid Username or Password")

    }

  }

  return (

    <div className="login-container">

      <div className="login-box">

        <h1>LOGIN</h1>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>

  )

}

export default Login