import ProjectCard from "./ProjectCard";
import type { Project } from "../types/project";

export default function Projects() {
  const projects: Project[] = [
    {
      title: "App de Costos de Recetas",
      description:
        "Calcula costos, margen de ganancia e IVA para productos gastronómicos.",
      tech: "React Native + Firebase",
    },
    {
      title: "Calculadora de Precios Panadería",
      description:
        "Herramienta para definir precios de venta según costos y margen.",
      tech: "React",
    },
    {
      title: "Sistema de Inventario",
      description:
        "Control de productos, stock y pedidos para pequeños negocios.",
      tech: "Firebase + React",
    },
  ];

  return (
    <section style={{ padding: "40px" }}>
      <h2>Proyectos 🚀</h2>
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </section>
  );
}