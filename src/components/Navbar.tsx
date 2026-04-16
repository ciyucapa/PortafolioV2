export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 40px",
        borderBottom: "1px solid #eee",
        position: "sticky",
        top: 0,
        background: "#fff",
        zIndex: 10,
      }}
    >
      <strong>Cindy Dev 👩‍💻</strong>

      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#home">Inicio</a>
       <a href="#projects">Proyectos</a>
        <a href="#contact">Contacto</a>
      </div>
    </nav>
  );
}