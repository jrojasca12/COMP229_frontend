import { Link } from "react-router-dom";

// Shown for any URL that does not match a route
export default function NotFound() {
  return (
    <div className="page">
      <h1>Page not found</h1>
      <p>That address does not exist on this site. Head back to the home page and try again.</p>
      <Link to="/" className="button primary">Go to Home</Link>
    </div>
  );
}
