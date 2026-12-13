import { useNavigate } from "react-router-dom";

// isEdit: when editing, the password is optional (blank = keep the current one).
function UserForm({ user, handleChange, handleSubmit, confirmPassword, handleConfirmChange, isEdit }) {
    const navigate = useNavigate();

    return (
        <form onSubmit={handleSubmit} className="form">
            <input type="hidden" name="id" value={user.id || ""} />

            <div className="form-group">
                <label htmlFor="firstNameTextField">First Name</label>
                <input
                    id="firstNameTextField"
                    name="firstName"
                    type="text"
                    className="form-control"
                    placeholder="Enter first name"
                    value={user.firstName || ""}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="lastNameTextField">Last Name</label>
                <input
                    id="lastNameTextField"
                    name="lastName"
                    type="text"
                    className="form-control"
                    placeholder="Enter last name"
                    value={user.lastName || ""}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="emailTextField">Email</label>
                <input
                    id="emailTextField"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="Enter an email"
                    value={user.email || ""}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="passwordTextField">
                    Password {isEdit && <small className="text-muted">(leave blank to keep the current one)</small>}
                </label>
                <input
                    id="passwordTextField"
                    name="password"
                    type="password"
                    className="form-control"
                    placeholder={isEdit ? "Enter a new password" : "Enter a password (min. 6 characters)"}
                    value={user.password || ""}
                    onChange={handleChange}
                    minLength={6}
                    autoComplete="new-password"
                    required={!isEdit}
                />
            </div>

            <div className="form-group">
                <label htmlFor="confirmPasswordTextField">Confirm Password</label>
                <input
                    id="confirmPasswordTextField"
                    name="confirmPassword"
                    type="password"
                    className="form-control"
                    placeholder="Confirm password"
                    value={confirmPassword || ""}
                    onChange={handleConfirmChange}
                    autoComplete="new-password"
                    required={!isEdit}
                />
            </div>
            <br />

            <button className="btn btn-primary" type="submit">
                <i className="fas fa-edit"></i> Submit
            </button>
            &nbsp; &nbsp;
            <button className="btn btn-warning" type="button" onClick={() => navigate(-1)} >
                <i className="fas fa-undo"></i>
                Cancel
            </button>
        </form>
    );
}

export default UserForm;
