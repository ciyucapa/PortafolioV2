import type { Project } from "../types/project";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: "16px",
        padding: "24px",
        marginBottom: "24px",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 2px 8px rgba(0,0,0,0.05)";
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>{project.title}</h3>

      <p style={{ marginBottom: "12px", color: "#555" }}>
        {project.description}
      </p>

      <small style={{ display: "block", marginBottom: "15px", color: "#888" }}>
        {project.tech}
      </small>

      <div style={{ display: "flex", gap: "10px" }}>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #000",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              background: "#000",
              color: "#fff",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Demo
          </a>
        )}
      </div>
    </div>
  );
}