import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login(e) {
    e.preventDefault();
    if (
      username === "Naveen" &&
      password === "Naveen@2006"
    ) {
      setUser({
        name: "Admin",
        role: "admin",
      });
      navigate("/products");
    }
    else if (
      username === "user" &&
      password === "user123"
    ) {
      setUser({
        name: "User",
        role: "user",
      });
      navigate("/products");
    }
    else {
      alert("Invalid Login");
    }
  }
  return (
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={login}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />
        <br /><br />
        <button type="submit">
          Login
        </button>
      </form>
      <br />
    </div>
  );
}