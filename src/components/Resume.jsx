function Resume() {
  return (
    <section id="resume" className="section resume">

      <div className="section-title">
        <p>My Journey</p>
        <h2>Resume</h2>
      </div>

      <div className="resume-container">

        {/* Education */}

        <div className="resume-column">

          <h3 className="resume-heading">Education</h3>

          <div className="resume-card">

            <span className="resume-year">
              2024 - Present
            </span>

            <h4>Bachelor of Engineering</h4>

            <p className="resume-place">
              Computer Science Engineering
            </p>

            <p>
              Currently pursuing my engineering degree with a strong
              interest in software development, web technologies and
              problem solving.
            </p>

          </div>

        </div>


        {/* Experience */}

        <div className="resume-column">

          <h3 className="resume-heading">Experience</h3>

          <div className="resume-card">

            <span className="resume-year">
              2026
            </span>

            <h4>Full Stack Web Development Intern</h4>

            <p className="resume-place">
              Future Interns
            </p>

            <p>
              Working on practical web development projects and
              building responsive applications using modern
              frontend and backend technologies.
            </p>

          </div>

        </div>

      </div>

      <div className="resume-download">

        <a
          href="/resume.pdf"
          className="btn"
          target="_blank"
          rel="noreferrer"
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

export default Resume;