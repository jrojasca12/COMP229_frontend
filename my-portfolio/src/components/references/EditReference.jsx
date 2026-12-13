import { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { getone, update } from "../../datasource/api-reference";
import ReferenceModel from "../../datasource/referenceModel";
import ReferenceForm from "./ReferenceForm";


function EditReference() {
    const navigate = useNavigate();
    const { id } = useParams()
    const [reference, setReference] = useState(new ReferenceModel());
    const [errorMsg, setErrorMsg] = useState('')

    // Load the current values from the backend to fill the form.
    useEffect(() => {
        getone(id)
            .then((res) => {
                if (res.success) {
                    setReference(res.data || {});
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
        setReference((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        update(id, reference)
            .then((res) => {
                if (res.success) {
                    alert(res.message);
                    navigate("/references/list");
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
                    <h1>Edit Reference</h1>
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

export default EditReference;
