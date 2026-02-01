export default function StudentDashboard() {
  const student = JSON.parse(localStorage.getItem("student"));

  if (!student) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className="container">
      <h2>Olá, {student.name} 👋</h2>

      <div className="grid grid-3">
        <div className="card center">
          <h3>📅 Sua aula</h3>
          <p>{student.time}</p>
          <button className="btn" onClick={() => window.open(student.meet, "_blank")}>
            Entrar no Meet
          </button>
        </div>

        <div className="card center">
          <h3>📚 Exercícios</h3>
          <button className="btn btn-light">Acessar</button>
        </div>

        <div className="card center">
          <h3>📖 Apostilas</h3>
          <button className="btn btn-light">Baixar</button>
        </div>
      </div>

      <div className="card center" style={{ marginTop: "40px" }}>
        <h3>❌ Não poderá comparecer?</h3>
        <button className="btn">Solicitar remarcação</button>
      </div>
    </div>
  );
}
