
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiPenTool,
} from 'react-icons/fi';

import '../css/Login.css';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(
      'Contributor authentication is coming soon. Your account will be accessible once registration and login are connected.'
    );
  };

  return (
    <main className="login-page">

      {/* LEFT BRAND SECTION */}
      <section className="login-visual">
        <div className="login-visual-overlay">

          <Link to="/" className="login-brand">
            <span className="login-brand-mark">KCA</span>
            <span>KENYA CORRESPONDENTS ASSOCIATION</span>
          </Link>

          <div className="login-visual-content">
            <span className="login-eyebrow">
              YOUR VOICE. YOUR STORY. YOUR IMPACT.
            </span>

            <h1>
              Stories have
              <br />
              the power to
              <br />
              <span>change things.</span>
            </h1>

            <p>
              Join a community of writers, storytellers and
              contributors sharing perspectives that matter
              across Kenya.
            </p>

            <Link to="/register" className="login-visual-link">
              Become a contributor <FiArrowRight />
            </Link>
          </div>

          <div className="login-visual-footer">
            <span>ESTABLISHED AUGUST 1997</span>
            <span>KENYA</span>
          </div>

        </div>
      </section>

      {/* LOGIN FORM */}
      <section className="login-form-section">
        <div className="login-form-container">

          <Link to="/" className="login-mobile-brand">
            <span>KCA</span>
            <small>KENYA CORRESPONDENTS ASSOCIATION</small>
          </Link>

          <div className="login-heading">
            <span className="login-eyebrow">CONTRIBUTOR ACCESS</span>

            <h2>Welcome back.</h2>

            <p>
              Sign in to manage your articles and continue
              sharing your stories with the KCA community.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>

            <div className="login-field">
              <label htmlFor="login-email">
                Email address
              </label>

              <div className="login-input-wrapper">
                <FiMail />

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <div className="login-password-heading">
                <label htmlFor="login-password">
                  Password
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <div className="login-input-wrapper">
                <FiLock />

                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <label className="login-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />

              <span>Remember me</span>
            </label>

            {message && (
              <div className="login-message" role="status">
                {message}
              </div>
            )}

            <button type="submit" className="login-submit">
              Sign in to your account
              <FiArrowRight />
            </button>

          </form>

          <div className="login-register">
            <p>
              Don't have a contributor account?
            </p>

            <Link to="/register" className="login-register-link">
              Become a contributor <FiArrowRight />
            </Link>
          </div>

          <div className="login-reader-note">
            <FiPenTool />

            <p>
              Just here to read? No account is needed.
              <Link to="/blogs"> Explore published stories.</Link>
            </p>
          </div>

          <div className="login-security">
            <FiShield />
            <span>Contributor account access</span>
          </div>

          <footer className="login-footer">
            © {new Date().getFullYear()} Kenya Correspondents Association
          </footer>

        </div>
      </section>

    </main>
  );
}

export default Login;
