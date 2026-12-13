import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { list as listUsers } from "../../datasource/api-user";
import { list as listProjects } from "../../datasource/api-project";
import { list as listServices } from "../../datasource/api-service";
import { list as listReferences } from "../../datasource/api-reference";

const sections = [
    { key: "users", title: "Users", icon: "fa-users", singular: "User", load: listUsers },
    { key: "projects", title: "Projects", icon: "fa-project-diagram", singular: "Project", load: listProjects },
    { key: "services", title: "Services", icon: "fa-concierge-bell", singular: "Service", load: listServices },
    { key: "references", title: "References", icon: "fa-user-tie", singular: "Reference", load: listReferences },
];

function AdminDashboard() {
    const [counts, setCounts] = useState({});
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        Promise.all(sections.map((s) => s.load()))
            .then((results) => {
                const newCounts = {};
                results.forEach((res, index) => {
                    if (res.success) {
                        newCounts[sections[index].key] = (res.data || []).length;
                    }
                    else {
                        setErrorMsg(res.message);
                    }
                });
                setCounts(newCounts);
            })
            .catch((err) => {
                setErrorMsg(err.message);
                console.log(err);
            });
    }, []);

    return (
        <main className="container">
            <h1>Admin Dashboard</h1>
            <p className="flash"><span>{errorMsg}</span></p>

            <div className="row row-cols-1 row-cols-md-2 g-4">
                {sections.map((section) => (
                    <div className="col" key={section.key}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h3 className="card-title">
                                    <i className={"fas " + section.icon}></i> {section.title}
                                </h3>
                                <p className="card-text">
                                    {counts[section.key] === undefined ? '...' : counts[section.key]} in the database
                                </p>
                                <Link className="btn btn-primary" to={"/" + section.key + "/list"}>
                                    <i className="fa-regular fa-rectangle-list"></i> List / Delete
                                </Link>
                                &nbsp;
                                <Link className="btn btn-success" to={"/" + section.key + "/add"}>
                                    <i className="fa-solid fa-square-plus"></i> Add {section.singular}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default AdminDashboard;
