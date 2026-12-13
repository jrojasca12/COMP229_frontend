import { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { getone, update } from "../../datasource/api-user";
import UserModel from "../../datasource/userModel";
import UserForm from "./UserForm";


function EditUser() {
    const navigate = useNavigate();
    const { id } = useParams()
    const [user, setUser] = useState(new UserModel());
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('')

    useEffect(() => {
        getone(id)
            .then((res) => {
                if (res.success) {
                    setUser(res.data || {});
                }
                else {
                    setErrorMsg(res.message);
                }
            })
            .catch((err) => {
                setErrorMsg(err.message);
                console.log(err);
            });
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        if (user.password && user.password !== confirmPassword) {
            setErrorMsg("ERROR: Passwords don't match!");
            return;
        }

        update(id, user)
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
                    <h1>Edit User</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <UserForm
                        user={user}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        confirmPassword={confirmPassword}
                        handleConfirmChange={(e) => setConfirmPassword(e.target.value)}
                        isEdit={true}
                    />
                </div>
            </div>
        </div>
    );
}

export default EditUser;
