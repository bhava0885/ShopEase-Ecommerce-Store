import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container section">
      <div className="state-box not-found">
        <h1 className="big-404">404</h1>
        <h2>Page not found</h2>
        <p>Oops! The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-accent btn-lg">Back to Home</Link>
      </div>
    </div>
  );
}

export default NotFound;
