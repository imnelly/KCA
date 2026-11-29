
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiMail,
  FiArrowRight,
  FiArrowLeft,
  FiShield,
  FiCheckCircle,
} from 'react-icons/fi';

import '../css/ForgotPassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="forgot-page">
      <section className="forgot-visual">
        <div className="forgot-visual-overlay">
          <Link to="/" className="forgot-brand">
            <span>KCA</span>
            <small>KENYA CORRESPONDENTS ASSOCIATION</small>
          </Link>

          <div className="forgot-visual-content">
            <span>CONTRIBUTOR SUPPORT</span>
            <h1>
              Your voice
              <br />
              deserves to
              <br />
              <strong>be heard.</strong>
            </h1>
            <p>
              We're here to help you regain access to your
              contributor account and continue sharing
              stories that matter.
            </p>
          </div>

          <footer>
            <span>ESTABLISHED AUGUST 1997</span>
            <span>KENYA</span>
          </footer>
        </div>
      </section>

      <section className="forgot-form-section">
        <div className="forgot-form-container">

          <Link to="/" className="forgot-mobile-brand">
            KCA
            <small>KENYA CORRESPONDENTS ASSOCIATION</small>
          </Link>

          {!submitted ? (
            <>
              <div className="forgot-icon">
                <FiShield />
              </div>

              <span className="forgot-eyebrow">
                ACCOUNT RECOVERY
              </span>

              <h2>Forgot your password?</h2>

              <p className="forgot-description">
                No worries. Enter the email address associated
                with your contributor account and we'll help
                you reset your password.
              </p>

              <form onSubmit={handleSubmit}>
                <label htmlFor="forgot-email">
                  Email address
                </label>

                <div className="forgot-input">
                  <FiMail />
                  <input
                    id="forgot-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <button type="submit">
                  Send reset instructions
                  <FiArrowRight />
                </button>
              </form>

              <Link to="/login" className="forgot-back">
                <FiArrowLeft />
                Back to sign in
              </Link>
            </>
          ) : (
            <div className="forgot-success">
              <FiCheckCircle />

              <span className="forgot-eyebrow">
                REQUEST RECEIVED
              </span>

              <h2>Check your inbox.</h2>

              <p>
                Your password reset request has been received
                for <strong>{email}</strong>.
              </p>

              <p className="forgot-notice">
                Password recovery emails will become available
                once the backend email service is connected.
              </p>

              <Link to="/login">
                Return to sign in <FiArrowRight />
              </Link>
            </div>
          )}

          <footer className="forgot-page-footer">
            © {new Date().getFullYear()} Kenya Correspondents Association
          </footer>
        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;
