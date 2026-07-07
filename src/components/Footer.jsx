import "../styles/footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com", icon: "🐙" },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "💼" },
  ];

  return (
    <footer className="footer">

      {/* Top */}
      <div className="footer-top">

        {/* Brand */}
        <div className="footer-brand">
          <a href="#hero" className="footer-logo">
            {"<Dev />"}
          </a>

          <p>
            Building beautiful web experiences with passion and precision.
          </p>

          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links-wrap">
          <h3>Quick Links</h3>

          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📧 chandru31122003@gmail.com</p>
          <p>📞 +91 95977 93657</p>
          <p>📍 Coimbatore, Tamil Nadu</p>

          <a href="#contact" className="footer-hire-btn">
            Hire Me →
          </a>
        </div>

      </div>

      {/* Divider */}
      <div className="footer-divider" />

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {currentYear} Chandru. All rights reserved.</p>
        <p>Built with ❤️ using React + Vite</p>
      </div>

    </footer>
  );
}

export default Footer;