import { list } from "../datasource/api-reference";
import useList from "../hooks/useList";

// "Maria Lopez" -> "ML"
const initials = (name = '') =>
    name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0].toUpperCase()).join('');

function References() {
    // References come from the database, through the backend.
    const { items: references, isLoading, errorMsg } = useList(list);

    return (
        <section className="references-section">
            <div className="references-heading">
                <p className="eyebrow">RECOMMENDATIONS</p>
                <h2>References</h2>
                <p>
                    Feedback from people who have worked with me
                    or supported my academic development.
                </p>
            </div>

            <p className="flash"><span>{errorMsg}</span></p>
            {isLoading && <p>Loading...</p>}
            {!isLoading && !errorMsg && references.length === 0 && <p>No references yet.</p>}

            <div className="references-grid">
                {references.map((reference) => (
                    <article className="reference-card" key={reference.id}>
                        <div className="quote-mark">&ldquo;</div>
                        <p className="testimonial">{reference.testimonial}</p>
                        <div className="reference-person">
                            <div className="reference-avatar">{initials(reference.name)}</div>
                            <div>
                                <h3>{reference.name}</h3>
                                {reference.position && <p>{reference.position}</p>}
                                {reference.company && <p>{reference.company}</p>}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default References;
