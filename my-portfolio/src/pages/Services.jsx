import { list } from "../datasource/api-service";
import useList from "../hooks/useList";

function Services() {
    // Services come from the database, through the backend.
    const { items: services, isLoading, errorMsg } = useList(list);

    return (
        <section className="services-section">
            <div className="services-heading">
                <p className="eyebrow">WHAT I CAN DO</p>
                <h2>My Services</h2>
                <p>
                    These are some of the technical areas I am learning
                    and developing skills in.
                </p>
            </div>

            <p className="flash"><span>{errorMsg}</span></p>
            {isLoading && <p>Loading...</p>}
            {!isLoading && !errorMsg && services.length === 0 && <p>No services yet.</p>}

            <div className="services-grid">
                {services.map((service, index) => (
                    <article className="service-card" key={service.id}>
                        <div className="service-icon">{String(index + 1).padStart(2, '0')}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Services;
