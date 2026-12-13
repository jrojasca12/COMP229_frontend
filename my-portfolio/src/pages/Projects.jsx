import { list } from "../datasource/api-project";
import useList from "../hooks/useList";

function Projects() {
    // Projects come from the database, through the backend.
    const { items: projects, isLoading, errorMsg } = useList(list);

    return (
        <section className="projects-section">
            <div className="projects-heading">
                <p className="eyebrow">MY WORK</p>
                <h2>Featured Projects</h2>
                <p>Here are some projects I've worked on or am developing.</p>
            </div>

            <p className="flash"><span>{errorMsg}</span></p>
            {isLoading && <p>Loading...</p>}
            {!isLoading && !errorMsg && projects.length === 0 && <p>No projects yet.</p>}

            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.id}>
                        {project.image &&
                            <img
                                src={project.image}
                                alt={project.title}
                                className="project-image"
                            />}

                        <div className="project-info">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            {project.completion &&
                                <p>
                                    <strong>Completed:</strong>{" "}
                                    {new Date(project.completion).toLocaleDateString(undefined,
                                        { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                                </p>}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;
