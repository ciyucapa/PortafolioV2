export default function Hero() {
  return (
    <section
      id="home"
      style={{
        padding: "80px 40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2.5rem" }}>
        Hola, soy Cindy Cáceres 👩‍💻
      </h1>

      <p style={{ maxWidth: "600px", margin: "20px auto" }}>
        Desarrolladora Frontend especializada en React y React Native.
        Creo aplicaciones enfocadas en negocios reales, especialmente
        en el sector gastronómico.
      </p>

      <button
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#000",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Ver proyectos
      </button>
    </section>
  );
}