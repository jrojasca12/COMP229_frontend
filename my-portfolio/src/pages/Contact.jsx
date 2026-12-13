import { useNavigate } from "react-router-dom";

function Contact() {
    const navigate = useNavigate();

    return (
        <section className="contact-section">
            <div className="contact-heading">
                <p className="eyebrow">GET IN TOUCH</p>
                <h2>Contact Me</h2>
                <p>
                    Have a question or want to discuss a project?
                    Feel free to send me a message.
                </p>
            </div>

            <div className="contact-content">
                <div className="contact-info">
                    <h3>Let's connect</h3>
                    <p>
                        I'm interested in learning, collaborating on
                        projects, and exploring opportunities in technology.
                    </p>
                    <p><strong>Email:</strong> jrojasca@my.centennialcollege.ca</p>
                    <p><strong>Location:</strong> Toronto, Ontario, Canada</p>
                </div>

                <form
                    className="contact-form"
                    onSubmit={(event) => {
                        event.preventDefault();
                        alert("Thank you! Your form has been submitted.");
                        navigate("/");
                    }}
                >
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                placeholder="Enter your first name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                placeholder="Enter your last name"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Write your message here"
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="button-primary">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact;
