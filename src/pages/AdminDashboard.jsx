import { useState } from "react";
import { users } from "../data/fakeDB";

export default function AdminDashboard() {
  const [students, setStudents] = useState(users.filter(u => u.role === "student"));
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [time, setTime] = useState("");
  const [meet, setMeet] = useState("");

  function addStudent() {
    if (!name || !username || !password || !time || !meet) return;

    const newStudent = {
      username,
      password,
      role: "student",
      name,
      time,
      meet,
    };

    setStudents([...students, newStudent]);
    users.push(newStudent);

    setName("");
    setUsername("");
    setPassword("");
    setTime("");
    setMeet("");
  }

  return (
    <div className="container">
      <h2 className="center">Painel da Professora</h2>

      <div className="card" style={{ maxWidth: "500px", margin: "auto" }}>
        <h3>Cadastrar aluno</h3>
        <input className="input" placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="input" placeholder="Usuário" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input className="input" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input className="input" placeholder="Horário" value={time} onChange={(e) => setTime(e.target.value)} />
        <input className="input" placeholder="Link do Meet" value={meet} onChange={(e) => setMeet(e.target.value)} />
        <button className="btn" style={{ width: "100%" }} onClick={addStudent}>Cadastrar</button>
      </div>

      <h3 className="center" style={{ marginTop: "40px" }}>Alunos cadastrados</h3>

      <div className="grid grid-3">
        {students.map((s, i) => (
          <div key={i} className="card center">
            <h4>{s.name}</h4>
            <p>Usuário: {s.username}</p>
            <p>{s.time}</p>
            <a href={s.meet} target="_blank" className="btn btn-light">Meet</a>
          </div>
        ))}
      </div>
    </div>
  );
}
