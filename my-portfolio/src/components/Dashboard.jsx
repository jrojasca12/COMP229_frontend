// import ProjectForm from "/projects/ProjectForm";

function Dashboard() {
    return (

        <section className="admin-section">
            <div className="admin-content">

                <h1>
                    Hello, I'm <span className="accent">Juan Rojas.</span>
                </h1>

                <h2>
                    Learning, buildlkasdjfldskjfing, and solving problems with technology.
                </h2>


                <div className="dashboard-grid">
                {/* <article className="dashobard-card">
                    <h3>Projects</h3>
                 <Routes>
                    <Route path="/ProjectForm" element={<ProjectForm />} />

                </Routes> 
                    <li>
                        <ul>Add</ul>
                        <ul>Edit</ul>
                        <ul>List One</ul>
                        <ul>List All</ul>

                    </li>
                </article> */}

                <article className="dashobard-card">
                    <h3>Services</h3>
                    <p>
                        uhh service
                    </p>
                </article>

                <article className="dashobard-card">
                    <h3>References</h3>
                    <p>
                        uhh reference
                    </p>
                </article>
            </div>
            </div>
        </section>
    );
}

export default Dashboard;
