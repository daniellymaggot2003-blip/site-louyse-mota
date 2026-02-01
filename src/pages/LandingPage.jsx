import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div>
      <header className="header container">
        <h1>Louyse Mota</h1>
        <a href="/login" className="btn btn-light">Área do aluno</a>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="center container"
      >
        <h2 style={{ fontSize: "48px" }}>Inglês do Zero 🚀</h2>
        <p style={{ fontSize: "20px", marginBottom: "30px" }}>
          Aulas ao vivo · Material incluso · Suporte direto com a professora
        </p>
        <a href="https://instagram.com/teacherlouyse" target="_blank" className="btn">
          Falar com a professora
        </a>
      </motion.section>

      <section className="container grid grid-3">
        {[
          "Aulas ao vivo pelo Google Meet",
          "Material exclusivo em PDF",
          "Turmas reduzidas e acompanhamento",
        ].map((item, i) => (
          <motion.div key={i} whileHover={{ scale: 1.05 }} className="card center">
            <h3>{item}</h3>
            <p>Método simples, direto e eficaz.</p>
          </motion.div>
        ))}
      </section>

      <footer className="center" style={{ margin: "40px", opacity: 0.7 }}>
        © 2026 — Louyse Mota
      </footer>
    </div>
  );
}
