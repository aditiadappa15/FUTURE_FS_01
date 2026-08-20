function Contact() {
  return (
    <section id="contact" className="section contact">

      <div className="section-title">
        <p>Get In Touch</p>
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            I'm always open to discussing new projects, ideas,
            internships, and opportunities.
          </p>

          <div className="contact-details">

            {/* Email */}

            <a
              href="mailto:adithiadappa14@gmail.com"
              className="contact-item"
            >
              <h4>Email</h4>
              <p>adithiadappa14@gmail.com</p>
            </a>


            {/* GitHub */}

            <a
              href="https://github.com/aditiadappa15"
              className="contact-item"
              target="_blank"
              rel="noreferrer"
            >
              <h4>GitHub</h4>
              <p>github.com/aditiadappa15</p>
            </a>


            {/* Instagram */}

            <a
              href="https://www.instagram.com/adiitiii.15/"
              className="contact-item"
              target="_blank"
              rel="noreferrer"
            >
              <h4>Instagram</h4>
              <p>instagram.com/adiitiii.15</p>
            </a>


            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/aditi-adappa-2467b3359"
              className="contact-item"
              target="_blank"
              rel="noreferrer"
            >
              <h4>LinkedIn</h4>
              <p>linkedin.com/in/aditi-adappa</p>
            </a>

          </div>

        </div>


        {/* Contact Form */}

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();

            const name = e.target.name.value;
            const email = e.target.email.value;
            const subject = e.target.subject.value;
            const message = e.target.message.value;

            const mailtoLink =
              `mailto:your-email@gmail.com` +
              `?subject=${encodeURIComponent(subject)}` +
              `&body=${encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\n${message}`
              )}`;

            window.location.href = mailtoLink;
          }}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" className="btn">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;