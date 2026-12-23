import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../../components/Icons/BrandIcons";
import { personalInfo } from "../../data/personalInfo";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import ElectricBorder from "../../components/ElectricBorder/ElectricBorder";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./Contact.module.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error | mailto_fallback
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam protection: silently ignore bot submissions filling hidden honeypot
    if (form.honeypot) {
      return;
    }

    if (!validate()) return;

    const endpoint = personalInfo.googleSheetScriptUrl;
    if (!endpoint) {
      setStatus("mailto_fallback");
      setFeedback(
        "Google Sheet endpoint is not configured yet. Your default email client has been prepared with this message—or you can copy my email directly."
      );
      window.location.href = buildMailtoHref();
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      // Send as text/plain JSON to avoid CORS preflight with Google Apps Script Web Apps
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          source: window.location.hostname || "portfolio",
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      const result = await response.json();
      if (result?.status !== "success") {
        throw new Error(result?.message || "Google Sheet rejected the submission.");
      }

      setStatus("success");
      setFeedback("Your message has been saved and delivered. Thank you for reaching out!");
      setForm({ name: "", email: "", subject: "", message: "", honeypot: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(
        err?.message ||
          "Unable to submit to Google Sheets right now. Please email me directly instead."
      );
    }
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className="editorial-container">
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={styles.leftCol}>
            <span className="section-eyebrow contact-reveal">06 — Contact</span>
            <h2 className={`${styles.heading} contact-reveal`}>
              Have an Idea? Let&apos;s Build Something Meaningful.
            </h2>
            <p className={`${styles.subtext} contact-reveal`}>
              Open to full-stack opportunities, freelance collaborations, and
              meaningful engineering conversations.
            </p>

            <div className={`${styles.channelList} contact-reveal`}>
              <div className={styles.channelRow}>
                <div className={styles.channelInfo}>
                  <Mail size={18} className={styles.channelIcon} aria-hidden="true" />
                  <div>
                    <span className={styles.channelLabel}>Email</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className={styles.channelValue}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                  aria-label="Copy email address"
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
              >
                <div className={styles.channelInfo}>
                  <LinkedInIcon size={18} className={styles.channelIcon} />
                  <div>
                    <span className={styles.channelLabel}>LinkedIn</span>
                    <span className={styles.channelValue}>
                      in/yogesh-singh-245a54321
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelLink}
              >
                <div className={styles.channelInfo}>
                  <GitHubIcon size={18} className={styles.channelIcon} />
                  <div>
                    <span className={styles.channelLabel}>GitHub</span>
                    <span className={styles.channelValue}>
                      github.com/ysbhadoriya
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Form */}
          <ElectricBorder
            color="#C8F135"
            borderRadius={20}
            className={`${styles.electricFormWrap} contact-reveal`}
          >
            <div className={styles.formPanel}>
            <form onSubmit={handleSubmit} noValidate className={styles.form}>
              {/* Honeypot field for spam protection */}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="company-field">Company</label>
                <input
                  id="company-field"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={handleChange("honeypot")}
                />
              </div>

              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Your name"
                    className={`${styles.input} ${
                      errors.name ? styles.inputError : ""
                    }`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className={styles.errorText}>
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="you@example.com"
                    className={`${styles.input} ${
                      errors.email ? styles.inputError : ""
                    }`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className={styles.errorText}>
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange("subject")}
                  placeholder="Project inquiry, role, or collaboration"
                  className={`${styles.input} ${
                    errors.subject ? styles.inputError : ""
                  }`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "error-subject" : undefined}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className={styles.errorText}>
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Tell me about your project, timeline, or how I can help..."
                  className={`${styles.textarea} ${
                    errors.message ? styles.inputError : ""
                  }`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className={styles.errorText}>
                    {errors.message}
                  </span>
                )}
              </div>

              {status === "success" && (
                <div className={styles.noticeSuccess} role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {(status === "error" || status === "mailto_fallback") && (
                <div className={styles.noticeWarn} role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className={styles.submitRow}>
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                  <Send size={15} aria-hidden="true" />
                </MagneticButton>
              </div>
            </form>
            </div>
          </ElectricBorder>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
