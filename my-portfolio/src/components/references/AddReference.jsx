import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { create } from "../../datasource/api-reference";
import ReferenceModel from "../../datasource/referenceModel";
import ReferenceForm from "./ReferenceForm";


function AddReference() {
    const navigate = useNavigate();

    const [reference, setReference] = useState(new ReferenceModel());
    const [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setReference((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        create(reference)
            .then((res) => {
                if (res.success) {
                    alert(res.message + " Id: " + res.data.id);
                    navigate("/reference/list");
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
                    <h1>Add reference Item</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <ReferenceForm 
                        reference={reference}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />
                </div>
            </div>
        </div>
    );
}

export default AddReference;