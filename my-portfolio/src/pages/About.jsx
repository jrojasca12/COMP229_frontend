
function About() {
    return (
        <section className="about-section">
            <div className="about-heading">
                <p className="eyebrow">ABOUT ME</p>
                <h2>About Me</h2>
            </div>

            <div className="about-content">
                <div className="about-photo">
                    <img id="profile-photo" src="/profile.jpg" alt="Portrait of My Name" />
                </div>

                <div className="about-text">
                    <h3>Hello! I'm Juan Rojas.</h3>

                    <p>
                        I'm a Software Engineering Technology student
                        at Centennial College. I'm developing my skills
                        in programming, software design, and web
                        application development.
                    </p>

                    <a
                        href="/resume.pdf"
                        className="button-primary"
                        target="_blank"
                        rel="noreferrer"
                    >
                        View My Resume (PDF)
                    </a>
                </div>
            </div>
        </section>
    );
}

export default About;
