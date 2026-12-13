import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react"
import { signin } from "../../datasource/api-user";
import { authenticate } from "./auth-helper";

const Signin = () => {
    const { state } = useLocation();
    // Where to go after signing in: the page the user was trying to open, or the dashboard.
    const from = state?.from || '/admin';

    let navigate = useNavigate();
    let [user, setUser] = useState({
        email: '',
        password: ''
    });
    let [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        signin(user).then(data => {
            if (data && data.success) {
                // Store the token returned by the backend, then continue.
                authenticate(data.token, () => {
                    navigate(from, { replace: true });
                })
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
        // -- Content for the Sign in page --
        <div className="container">
            <div className="row">
                <div className="offset-md-3 col-md-6">
                    <h1>Sign in</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <form onSubmit={handleSubmit} className="form">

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
                                placeholder="Enter your password"
                                name="password"
                                value={user.password || ''}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />
                        </div>
                        <br />

                        <button className="btn btn-primary" type="submit">
                            <i className="fas fa-right-to-bracket"></i> Sign in
                        </button>
                        &nbsp; &nbsp;
                        <Link to="/users/signup" style={{ textDecoration: 'none' }}>
                            <i className="fas fa-user-plus"></i> Sign up
                        </Link>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default Signin;
