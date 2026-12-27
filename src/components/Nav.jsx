import React, { useEffect, useRef, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#capabilities" },
  { label: "Audience", href: "#audience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

// Same details as Contact.jsx
const WHATSAPP_NUMBER = "919446423931";
const EMAIL = "eventlabsentertainments@gmail.com";

const message = "Hi EventLabs, I would like to discuss an event.";

function ContactBubble() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div className="bubble" ref={ref}>
      {open && (
        <div className="bubble-options">
          <p>
            Let’s make it happen.
            <small>Choose how you want to reach us</small>
          </p>

          <a
            className="bubble-wa"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21z" />
                <path d="M8.5 8c0 4 3.5 7.5 7.5 7.5l1-2-2.5-1-1 1c-1.5-.5-2.5-1.500-3-3l1-1-1-2.500-2 1z" />
              </svg>
            </i>
            <span>
              <strong>WhatsApp</strong>
              <small>Chat with our team</small>
            </span>
            <b aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg></b>
          </a>

          <a
            className="bubble-mail"
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Event Enquiry")}`}
          >
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </i>
            <span>
              <strong>Email</strong>
              <small>{EMAIL}</small>
            </span>
            <b aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg></b>
          </a>
        </div>
      )}

      <button
        type="button"
        className={`bubble-toggle ${open ? "is-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 5h16v11H9l-5 4V5zM8 10.500h8" />
          )}
        </svg>
        <span>{open ? "Close" : "Let’s talk"}</span>
      </button>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <header className={`topnav ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#" className="topnav-brand" aria-label="EventLabs home">
        <img src="/logo_white.png" alt="EventLabs Entertainments" />
      </a>

      <nav
        id="topnav-menu"
        className={`topnav-links ${menuOpen ? "is-open" : ""}`}
        aria-label="Main"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="topnav-quote" data-cursor="QUOTE">
        Get a Quote <span aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 18L18 6M8 6h10v10" />
        </svg></span>
      </a>

      <button
        type="button"
        className={`topnav-burger ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls="topnav-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        <i />
        <i />
        <i />
      </button>
    </header>

    <ContactBubble />
    </>
  );
}

export default Nav;