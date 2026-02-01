import { useState } from "react";
import { users } from "../data/fakeDB";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) return alert("Usuário ou senha inválidos");

    if (user.role === "admin") {
      window.location.href = "/admin";
    } else {
      localStorage.setItem("student", JSON.stringify(user));
      window.location.href = "/aluno";
    }
  }

  return (
    <div className="container center" style={{ marginTop: "120px", maxWidth: "400px" }}>
      <div className="card">
        <h2>Login</h2>
        <input className="input" placeholder="Usuário" onChange={(e) => setUsername(e.target.value)} />
        <input type="password" className="input" placeholder="Senha" onChange={(e) => setPassword(e.target.value)} />
        <button className="btn" style={{ width: "100%" }} onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}
