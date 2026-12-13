import { Route, Routes, Outlet } from 'react-router-dom'

import Home from './pages/Home';
import About from './pages/About';
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import References from "./pages/References";
import Contact from "./pages/Contact";
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./components/admin/adminDashboard";
import ListProject from "./components/projects/ListProjects";
import AddProject from "./components/projects/AddProject";
import EditProject from "./components/projects/EditProject";
import ListUser from "./components/users/ListUsers";
import AddUser from "./components/users/AddUser";
import EditUser from "./components/users/EditUser";
import ListService from "./components/services/ListServices";
import AddService from "./components/services/AddService";
import EditService from "./components/services/EditService";
import ListReference from "./components/references/ListReferences";
import AddReference from "./components/references/AddReference";
import EditReference from "./components/references/EditReference";
import Signup from "./components/auth/Signup";
import Signin from "./components/auth/Signin";
import PrivateRoute from "./components/auth/PrivateRoute";

function MainRouter() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Layout />}>
                    {/* -- Public pages (their data comes from the backend) -- */}
                    <Route index element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/references" element={<References />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/users/signup" element={<Signup />} />
                    <Route path="/users/signin" element={<Signin />} />

                    {/* -- Protected pages: the Admin Dashboard and every page it links to.
                           PrivateRoute sends visitors who are not signed in to the sign-in form. -- */}
                    <Route element={<PrivateRoute><Outlet /></PrivateRoute>}>
                        <Route path="/admin" element={<AdminDashboard />} />

                        <Route path="/users/list" element={<ListUser />} />
                        <Route path="/users/add" element={<AddUser />} />
                        <Route path="/users/edit/:id" element={<EditUser />} />

                        <Route path="/projects/list" element={<ListProject />} />
                        <Route path="/projects/add" element={<AddProject />} />
                        <Route path="/projects/edit/:id" element={<EditProject />} />

                        <Route path="/services/list" element={<ListService />} />
                        <Route path="/services/add" element={<AddService />} />
                        <Route path="/services/edit/:id" element={<EditService />} />

                        <Route path="/references/list" element={<ListReference />} />
                        <Route path="/references/add" element={<AddReference />} />
                        <Route path="/references/edit/:id" element={<EditReference />} />
                    </Route>

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>

        </div>
    );
}

export default MainRouter;
