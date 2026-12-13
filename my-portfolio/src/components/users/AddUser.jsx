import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { create } from "../../datasource/api-user";
import UserModel from "../../datasource/userModel";
import UserForm from "./UserForm";


function AddUser() {
    const navigate = useNavigate();

    const [user, setUser] = useState(new UserModel());
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        if (user.password !== confirmPassword) {
            setErrorMsg("ERROR: Passwords don't match!");
            return;
        }

        create(user)
            .then((res) => {
                if (res.success) {
                    alert(res.message);
                    navigate("/users/list");
                }
                else {
                    setErrorMsg(res.message);
                }
            })
            .catch((err) => {
                setErrorMsg(err.message);
                console.log(err);
            });
    };

    return (
        <div className="container">
            <div className="row">
                <div className="offset-md-3 col-md-6">
                    <h1>Add User</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <UserForm
                        user={user}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        confirmPassword={confirmPassword}
                        handleConfirmChange={(e) => setConfirmPassword(e.target.value)}
                        isEdit={false}
                    />
                </div>
            </div>
        </div>
    );
}

export default AddUser;
