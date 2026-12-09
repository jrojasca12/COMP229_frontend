import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { create } from "../../datasource/api-service";
import ServiceModel from "../../datasource/serviceModel";
import ServiceForm from "./ServiceForm";


function AddService() {
    const navigate = useNavigate();

    const [service, setService] = useState(new ServiceModel());
    const [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setService((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // cancel the form submission.

        create(service)
            .then((res) => {
                if (res.success) {
                    alert(res.message + " Id: " + res.data.id);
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
                    <h1>Add Service Item</h1>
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

export default AddService;