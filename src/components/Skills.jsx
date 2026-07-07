import "../styles/skills.css";

const skills = [
  { name: "React.js", level: 90, icon: "⚛️", color: "#61dafb" },
  { name: "JavaScript", level: 85, icon: "🟨", color: "#f7df1e" },
  { name: "HTML5", level: 95, icon: "🌐", color: "#e34f26" },
  { name: "CSS3", level: 88, icon: "🎨", color: "#264de4" },
  { name: "Node.js", level: 75, icon: "🟢", color: "#68a063" },
    { name: "Express.js", level: 80, icon: "🟢", color: "#000000" },
  { name: "MongoDB", level: 70, icon: "🍃", color: "#47a248" },
  { name: "Git", level: 80, icon: "🔀", color: "#f05032" },
];

const tools = [
  "VS Code", "GitHub", "Figma",
  "MongoDB Compass", "Vite", "npm", "Chrome DevTools",
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My <span>Skills</span></h2>
      <p className="section-subtitle">Technologies I work with</p>

      <div className="skills-container">

        {/* Skill Bars */}
        <div className="skills-bars">
          <h3 className="skills-heading">Technical Skills</h3>
          {skills.map((skill, index) => (
            <div
              className="skill-item"
              key={skill.name}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-info">
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="skills-right">

          {/* Tools */}
          <div className="tools-section">
            <h3 className="skills-heading">Tools & Platforms</h3>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <div
                  className="tool-badge"
                  key={tool}
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;