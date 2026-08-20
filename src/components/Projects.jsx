function Projects() {
  const projects = [
    {
      title: "Tourism Website",
      description:
        "A responsive tourism website that provides information about popular tourist destinations, attractions, and travel tips.",
      tech: "HTML • CSS  • JavaScript",
      github: "https://github.com/aditiadappa15/aditi-tourism-webpage",
     
    },
    
{
      title: "Hotel Management System",
      description:
        "A web-based application for managing hotel operations, including room reservations, guest information, and billing.",
      tech: "HTML • CSS • JavaScript • Node.js",
      github: "https://github.com/aditiadappa15/Hotel-Management-System",
     
    },

    {
      title: "Smart Parking API",
      description:
        "A REST API for managing smart parking solutions, including real-time availability updates and reservation management.",
      tech: "HTML • CSS • JavaScript • Node.js",
      github: "https://github.com/aditiadappa15/Smart-Parking-API",
     
    },
    {
      title: "FitPulse",
      description:
        "A full-stack fitness tracking web application that helps users monitor workouts, food consumption, calories, and BMI.",
      tech: "HTML • CSS • JavaScript • Node.js • Express.js • MongoDB",
      github: "https://github.com/aditiadappa15/FITPULSE",
     
    },

    {
      title: "Student Management System",
      description:
        "A web-based application designed to manage student information and perform basic CRUD operations.",
      tech: "HTML • CSS • JavaScript • Node.js",
      github: "https://github.com/aditiadappa15/Student-Management-System",
    
    },
  ];

  return (
    <section id="projects" className="section projects">

      <div className="section-title">
        <p>My Recent Work</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.title}>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech}
              </div>

              <div className="project-buttons">

                <a
                  href={project.github}
                  className="project-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;