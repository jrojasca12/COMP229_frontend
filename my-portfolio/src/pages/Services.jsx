
function Services() {
    return (
        <section className="services-section">
            <div className="services-heading">
                <p className="eyebrow">WHAT I CAN DO</p>
                <h2>My Services</h2>
                <p>
                    These are some of the technical areas I am learning
                    and developing skills in.
                </p>
            </div>

            <div className="services-grid">
                <article className="service-card">
                    <div className="service-icon">01</div>
                    <h3>Web Development</h3>
                    <p>
                        Creating websites with HTML, CSS, JavaScript,
                        and React to build clear and user-friendly interfaces.
                    </p>
                </article>

                <article className="service-card">
                    <div className="service-icon">02</div>
                    <h3>Software Development</h3>
                    <p>
                        Developing programming skills to create applications
                        that organize information and solve practical problems.
                    </p>
                </article>

                <article className="service-card">
                    <div className="service-icon">03</div>
                    <h3>Database Management</h3>
                    <p>
                        Learning to design databases, organize data,
                        and write SQL queries to retrieve information.
                    </p>
                </article>
            </div>
        </section>
    );
}

export default Services;
