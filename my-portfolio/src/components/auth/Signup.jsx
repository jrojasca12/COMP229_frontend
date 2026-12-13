import { Link, useNavigate } from "react-router-dom";
import { useState } from "react"
import { create } from "../../datasource/api-user";
import UserModel from "../../datasource/userModel";

const Signup = () => {

    let navigate = useNavigate();
    let [user, setUser] = useState(new UserModel());
    let [confirmPassword, setConfirmPassword] = useState('');
    let [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (user.password !== confirmPassword) {
            setErrorMsg("ERROR: Passwords don't match!");
            return;
        }

        // The password travels to the backend, which stores only its salted hash.
        create(user).then(data => {
            if (data && data.success) {
                alert(data.message + " You can now sign in.");
                navigate("/users/signin");
            }
            else {
                setErrorMsg(data.message);
            }
        }).catch(err => {
            setErrorMsg(err.message);
            console.log(err)
        });
    };

    return (
        // -- Content for the Sign up page --
        <div className="container">
            <div className="row">
                <div className="offset-md-3 col-md-6">
                    <h1>Sign up</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <form onSubmit={handleSubmit} className="form">
                        <div className="form-group">
                            <label htmlFor="firstNameTextField">First Name</label>
                            <input type="text" className="form-control"
                                id="firstNameTextField"
                                placeholder="Enter first name"
                                name="firstName"
                                value={user.firstName || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <br />
                        <div className="form-group">
                            <label htmlFor="lastNameTextField">Last Name</label>
                            <input type="text" className="form-control"
                                id="lastNameTextField"
                                placeholder="Enter last name"
                                name="lastName"
                                value={user.lastName || ''}
                                onChange={handleChange}
                            />
                        </div>
                        <br />
                        <div className="form-group">
                            <label htmlFor="emailTextField">Email</label>
                            <input type="email" className="form-control"
                                id="emailTextField"
                                placeholder="Enter your email"
                                name="email"
                                value={user.email || ''}
                                onChange={handleChange}
                                autoComplete="username"
                                required
                            />
                        </div>
                        <br />
                        <div className="form-group">
                            <label htmlFor="passwordTextField">Password</label>
                            <input type="password" className="form-control"
                                id="passwordTextField"
                                placeholder="Enter a password (min. 6 characters)"
                                name="password"
                                value={user.password || ''}
                                onChange={handleChange}
                                minLength={6}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                        <br />
                        <div className="form-group">
                            <label htmlFor="confirmPasswordTextField">Confirm Password</label>
                            <input type="password" className="form-control"
                                id="confirmPasswordTextField"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                        <br />

                        <button className="btn btn-primary" type="submit">
                            <i className="fas fa-user-plus"></i> Sign up
                        </button>
                        &nbsp; &nbsp;
                        <Link to="/users/signin" className="btn btn-warning">
                            <i className="fas fa-undo"></i> Cancel
                        </Link>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default Signup;
