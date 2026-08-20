import profilePic from "../assets/portfolio.jpeg";
function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <p className="hello">Hello, I'm</p>

        <h1>Aditi Adappa</h1>

        



        <p className="description">  
          an aspiring Full Stack Web Developer who loves to build clean, 
          responsive and user-friendly web applications
          using modern web technologies.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn">
            View My Work
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="home-image">
        <div className="profile-circle">
          <img src={profilePic} alt="Aditi Adappa" />
        </div>
      </div>
    </section>
  );
}

export default Home;