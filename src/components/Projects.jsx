import { useState } from "react";
import "../styles/projects.css";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    desc: "Full stack e-commerce app with React, Node.js, MongoDB. Features include Google Auth, COD payment, Admin panel.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/chandru-3112/ShopEasy",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Portfolio Website",
    desc: "Personal portfolio website built with React and Vite. Dark theme with smooth animations.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
    tags: ["React", "Vite", "CSS"],
    github: "https://github.com/chandru-3112/Portfolio",
    category: "Frontend",
  },
  {
    id: 3,
    title: "Weather App",
    desc: "Real-time weather application using OpenWeather API. Shows temperature, humidity, wind speed.",
    image: "https://www.shutterstock.com/image-photo/woman-checking-weather-using-app-260nw-2340226325.jpg",
    tags: ["JS", "API", "CSS"],
    github: "https://github.com/chandru-3112/Weather-App",
    category: "Frontend",
  },
];

const filters = ["All", "Frontend", "Full Stack"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter((p) =>
    activeFilter === "All" ? true : p.category === activeFilter
  );

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My <span>Projects</span></h2>
      <p className="section-subtitle">Some things I've built</p>

      {/* Filter */}
      <div className="projects-filter">
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="projects-grid">
        {filtered.map((project, index) => (
          <div
            className="project-card"
            key={project.id}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Image */}
            <div className="project-img-wrap">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <a href={project.github} target="_blank" rel="noreferrer" className="overlay-btn">
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* Info */}
            <div className="project-info">
              <div className="project-category">{project.category}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              {/* Tags */}
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              {/* Links */}
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                  GitHub ↗
                </a>
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;