

function Projects() {
    const projects = [
        {
            title: "Smart Driving Assistant",
            description: "A project exploring driving safety features and driver assistance technology.",
            role: "Project Developer",
            date: "October 2026",
            image: "/driving-assistant.jpg"
        },
        {
            title: "Inventory Management System",
            description: "An application concept for organizing products and tracking inventory.",
            role: "Developer",
            date: "September 2026",
            image: "/inventory-system.jpg"
        },
        {
            title: "Personal Portfolio Website",
            description: "A website showcasing my background, skills, and projects.",
            role: "Web Developer",
            date: "October 2026",
            image: "/portfolio.jpg"
        }
    ];
    return (
        <section className="projects-section">
            <div className="projects-heading">
                <p className="eyebrow">MY WORK</p>
                <h2>Featured Projects</h2>
                <p>Here are some projects I've worked on or am developing.</p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.title}>
                        <img
                            src={project.image}
                            alt={project.title}
                            className="project-image"
                        />

                        <div className="project-info">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <p><strong>My role:</strong> {project.role}</p>
                            <p><strong>Date:</strong> {project.date}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;
