
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import References from "./pages/References";
import Contact from "./pages/Contact";
import Dashboard from "./components/Dashboard";
import ListProject from "./components/projects/ListProjects";
import AddProject from "./components/projects/AddProject";
// import EditProject from "./components/projects/EditProject";

import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/references" element={<References />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/projects/list" element={
                        <PrivateRoute>
                            <ListProject />
                        </PrivateRoute>
                    } />
                    <Route path="/projects/add" element={
                        <PrivateRoute>
                            <AddProject />
                        </PrivateRoute>
                    } />
                    {/* <Route path="/projects/edit/:id" element={
                        <PrivateRoute>
                            <EditProject />
                        </PrivateRoute>
                    } /> */}
                </Routes>
            </main>
        </>
    );
}

export default App;
