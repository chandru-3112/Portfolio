import { useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/contact.css";


const SERVICE_ID = "service_ues3cwr";
const TEMPLATE_ID = "template_bj4p16f";
const PUBLIC_KEY = "6lUQ9isRaxnKOL0fI";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name required";
    if (!form.email.trim()) newErrors.email = "Email required";
    if (!form.subject.trim()) newErrors.subject = "Subject required";
    if (!form.message.trim()) newErrors.message = "Message required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSending(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        PUBLIC_KEY
      );

      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      console.log(err);
      alert("Message not send! Try again!");
    } finally {
      setSending(false);
    }
  };

  const contactInfo = [
    { icon: "📧", label: "Email", value: "chandru31122003@gmail.com", href: "mailto:chandru31122003@gmail.com" },
    { icon: "📞", label: "Phone", value: "+91 9597793657", href: "tel:+91 9597793657" },
    { icon: "📍", label: "Location", value: "Combatore, Tamil Nadu", href: "https://www.google.com/maps/@11.0185049,76.9747569,16z?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D" },
  ];

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Get In <span>Touch</span></h2>
      <p className="section-subtitle">Have a project in mind? Let's work together!</p>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's talk about your project</h3>
          <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!</p>

          <div className="contact-details">
            {contactInfo.map((info, index) => (
              <a href={info.href} className="contact-detail-item" key={info.label} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="contact-icon">{info.icon}</div>
                <div>
                  <p className="contact-label">{info.label}</p>
                  <p className="contact-value">{info.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="success-wrap">
              <div className="success-icon">🎉</div>
              <h3>Message Sent!</h3>
              <p>Thank you! I'll get back to you soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} className={errors.name ? "error" : ""} />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Your Email</label>
                  <input type="email" name="email" placeholder="john@gmail.com" value={form.email} onChange={handleChange} className={errors.email ? "error" : ""} />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" placeholder="Project Discussion" value={form.subject} onChange={handleChange} className={errors.subject ? "error" : ""} />
                {errors.subject && <span className="error-msg">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea name="message" placeholder="Tell me about your project..." value={form.message} onChange={handleChange} className={errors.message ? "error" : ""} rows={5} />
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={sending}>
                {sending ? (<><span className="btn-spinner" /> Sending...</>) : ("Send Message →")}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}

export default Contact;