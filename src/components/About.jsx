function About() {
  return (
    <section id="about" className="section about">
      <div className="section-title">
        <p>Get To Know Me</p>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-text">
         

          <p>
            I am an aspiring Full Stack Web Developer interested in building modern,
            responsive and user-friendly web applications.
          </p>

          <p>
            I enjoy learning new technologies, solving programming problems
            and turning ideas into useful applications.
          </p>

          <p>
            My goal is to grow as a full stack developer and build
            meaningful projects that solve real-world problems.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-box">
            <h4>Student</h4>
            <p>Computer Science Engineering</p>
          </div>

          <div className="detail-box">
            <h4>Focus</h4>
            <p>Full Stack Development</p>
          </div>

          <div className="detail-box">
            <h4>Interests</h4>
            <p>Web Development & Problem Solving</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;