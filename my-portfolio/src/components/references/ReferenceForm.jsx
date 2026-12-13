import { useNavigate } from "react-router-dom";

function ReferenceForm( {reference, handleChange, handleSubmit } ) {
    const navigate = useNavigate();

    return (
        <form onSubmit={handleSubmit} className="form">
            <input type="hidden" name="id" value={reference.id || ""} />

            <div className="form-group">
                <label htmlFor="nameTextField">Name</label>
                <input
                    id="nameTextField"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Enter the name of the person"
                    value={reference.name || ""}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="testimonialTextField">Testimonial</label>
                <textarea
                    id="testimonialTextField"
                    name="testimonial"
                    className="form-control"
                    placeholder="Enter what the person says about you"
                    value={reference.testimonial || ""}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="positionTextField">Position</label>
                <input
                    id="positionTextField"
                    name="position"
                    type="text"
                    className="form-control"
                    placeholder="Enter the position (e.g. Professor)"
                    value={reference.position || ""}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="companyTextField">Company</label>
                <input
                    id="companyTextField"
                    name="company"
                    type="text"
                    className="form-control"
                    placeholder="Enter the company or institution"
                    value={reference.company || ""}
                    onChange={handleChange}
                />
            </div>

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

export default ReferenceForm;
