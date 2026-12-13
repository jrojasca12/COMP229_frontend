import { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { getone, update } from "../../datasource/api-service";
import ServiceModel from "../../datasource/serviceModel";
import ServiceForm from "./ServiceForm";


function EditService() {
    const navigate = useNavigate();
    const { id } = useParams()
    const [service, setService] = useState(new ServiceModel());
    const [errorMsg, setErrorMsg] = useState('')

    // Load the current values from the backend to fill the form.
    useEffect(() => {
        getone(id)
            .then((res) => {
                if (res.success) {
                    setService(res.data || {});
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
        setService((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        update(id, service)
            .then((res) => {
                if (res.success) {
                    alert(res.message);
                    navigate("/services/list");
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
                    <h1>Edit Service</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <ServiceForm
                        service={service}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />
                </div>
            </div>
        </div>
    );
}

export default EditService;
