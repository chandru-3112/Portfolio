import "../styles/about.css";

function About() {
    const facts = [
        { icon: "🎓", label: "Education", value: "Bachelor of Commerce" },
        { icon: "📍", label: "Location", value: "Coimbatore, Tamil Nadu" },
        { icon: "💼", label: "Experience", value: "Fresher" },
        { icon: "🌐", label: "Languages", value: "Tamil, English" },
    ];

    return (
        <section className="about" id="about">
            <h2 className="section-title">About <span>Me</span></h2>
            <p className="section-subtitle">Get to know me better</p>
            <div className="about-container">
                <div className="about-image-wrap">
                    <div className="about-image-bg" />
                    <div className="about-image">
                        <img
                            src="src\assets\dba917aa-c06e-45dc-bb24-e50606cade95.png"
                            alt="Profile"
                        />
                    </div>
                </div>
                <div className="about-info">
                    <h3 className="about-greeting">
                        I'm a <span>React Developer</span>
                    </h3>
                    <p className="about-desc">
                        Hi, I'm <b>Chandru K</b>, a fresher MERN Stack Developer
                        passionate about creating responsive and user-friendly web
                        applications. I have knowledge in React.js, JavaScript,
                        Node.js, Express.js, and MongoDB, and I enjoy building
                        modern websites with clean UI and smooth functionality.
                    </p>

                    <p className="about-desc">
                        As a self-motivated learner, I am always eager to improve
                        my skills, explore new technologies, and work on real-world
                        projects. I am looking forward to starting my career in web
                        development and growing as a software developer.
                    </p>
                    <div className="about-facts">
                        {facts.map((fact, index) => (
                            <div
                                className="fact-item"
                                key={fact.label}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <span className="fact-icon">{fact.icon}</span>
                                <div>
                                    <p className="fact-label">{fact.label}</p>
                                    <p className="fact-value">{fact.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="about-btns">
                        <a href="#contact" className="btn-primary">
                            Hire Me →
                        </a>
                        <a href="public\Chandru K.pdf" download className="btn-secondary">
                            Download Resume ↓
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;