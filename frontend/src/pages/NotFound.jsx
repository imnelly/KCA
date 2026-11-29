
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import '../css/NotFound.css';

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1>Page not found.</h1>

        <p>
          The page you're looking for may have been moved,
          removed, or doesn't exist.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            <FiHome /> Back to home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="not-found-back"
          >
            <FiArrowLeft /> Go back
          </button>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
