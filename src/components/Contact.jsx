function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="tag">06 / 06</div>

      <div className="contact-main">
        <p className="eyebrow">HAVE AN EVENT IN MIND?</p>

        <h2 className="mega">
          LET'S
          <br />
          MAKE IT
          <br />
          <span className="red">HAPPEN.</span>
        </h2>

        <p className="contact-description">
          Tell us what you are planning, what you want people
          to feel, and where you want to take it. We'll take it
          from there.
        </p>

        <div className="contact-actions">
          <a
            className="contact-button whatsapp-button"
            href="https://wa.me/919446423931?text=Hi%20EventLabs%2C%20I%20would%20like%20to%20discuss%20an%20event."
            target="_blank"
            rel="noopener noreferrer"
          >
            TALK ON WHATSAPP <b><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg></b>
          </a>
          <a
            className="contact-button"
            href="mailto:eventlabsentertainments@gmail.com?subject=Event%20Enquiry"
          >
            SEND AN ENQUIRY <b><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg></b>
          </a>
        </div>
      </div>

      <footer>
        <span>EVENTLABS ENTERTAINMENTS</span>
        <span>PALAKKAD / KERALA / INDIA</span>
        <span>© 2026</span>
      </footer>
    </section>
  );
}

export default Contact;