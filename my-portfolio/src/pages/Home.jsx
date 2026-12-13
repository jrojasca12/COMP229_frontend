import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="home-section">
            <div className="home-content">
                <p className="eyebrow">SOFTWARE ENGINEERING STUDENT</p>

                <h1>
                    Hello, I'm <span className="accent">Juan Rojas.</span>
                </h1>

                <h2>
                    Learning, building, and solving problems with technology.
                </h2>

                <p className="home-description">
                    Welcome to my portfolio! I'm a software development
                    student interested in programming, web development,
                    and creating useful technology solutions.
                </p>

                <p className="mission">
                    My goal is to keep learning, improve my technical
                    skills, and build applications that solve real problems.
                </p>

                <div className="home-buttons">
                    <Link to="/projects" className="button-primary">
                        View My Projects
                    </Link>

                    <Link to="/about" className="button-secondary">
                        About Me
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Home;
