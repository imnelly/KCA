
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiPenTool,
} from 'react-icons/fi';

import '../css/Register.css';

const interests = [
  'Journalism',
  'Photography',
  'Videography',
  'Opinion writing',
  'Feature stories',
  'Media and communication',
];

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [selectedInterests, setSelectedInterests] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
  };

  const handleInterestChange = (interest) => {
    setSelectedInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password.length < 8) {
      setMessageType('error');
      setMessage('Your password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessageType('error');
      setMessage('Your passwords do not match. Please try again.');
      return;
    }

    if (selectedInterests.length === 0) {
      setMessageType('error');
      setMessage('Please select at least one area of interest.');
      return;
    }

    setMessageType('success');
    setMessage(
      'Your details have passed the frontend checks. Account creation will be available once the registration system is connected.'
    );
  };

  return (
    <main className="register-page">

      <section className="register-visual">
        <div className="register-visual-overlay">

          <Link to="/" className="register-brand">
            <span className="register-brand-mark">KCA</span>
            <span>KENYA CORRESPONDENTS ASSOCIATION</span>
          </Link>

          <div className="register-visual-content">
            <span className="register-eyebrow">
              EVERY VOICE MATTERS
            </span>

            <h1>
              Your story
              <br />
              deserves to
              <br />
              <span>be heard.</span>
            </h1>

            <p>
              Become part of a growing community of storytellers
              sharing knowledge, experiences and perspectives
              that matter across Kenya.
            </p>

            <div className="register-visual-note">
              <FiPenTool />
              <span>
                Write. Share. Inspire. Make an impact.
              </span>
            </div>
          </div>

          <div className="register-visual-footer">
            <span>ESTABLISHED AUGUST 1997</span>
            <span>KENYA</span>
          </div>

        </div>
      </section>

      <section className="register-form-section">
        <div className="register-form-container">

          <Link to="/" className="register-mobile-brand">
            <span>KCA</span>
            <small>KENYA CORRESPONDENTS ASSOCIATION</small>
          </Link>

          <div className="register-heading">
            <span className="register-eyebrow">
              JOIN THE CONTRIBUTOR COMMUNITY
            </span>

            <h2>Create your account.</h2>

            <p>
              Tell us a little about yourself and the stories
              you'd like to share.
            </p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>

            <div className="register-field">
              <label htmlFor="register-name">Full name</label>

              <div className="register-input-wrapper">
                <FiUser />
                <input
                  id="register-name"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email address</label>

              <div className="register-input-wrapper">
                <FiMail />
                <input
                  id="register-email"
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

            <div className="register-field">
              <label htmlFor="register-phone">Phone number</label>

              <div className="register-input-wrapper">
                <FiPhone />
                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  placeholder="e.g. 0712 345 678"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-password">Password</label>

              <div className="register-input-wrapper">
                <FiLock />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="At least 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-confirm-password">
                Confirm password
              </label>

              <div className="register-input-wrapper">
                <FiLock />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="register-interests">
              <div className="register-interests-heading">
                <label>Areas of interest</label>
                <span>Select all that apply</span>
              </div>

              <div className="register-interest-options">
                {interests.map((interest) => (
                  <label
                    className={`register-interest-option ${
                      selectedInterests.includes(interest) ? 'selected' : ''
                    }`}
                    key={interest}
                  >
                    <input
                      type="checkbox"
                      checked={selectedInterests.includes(interest)}
                      onChange={() => handleInterestChange(interest)}
                    />
                    <span>{interest}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="register-membership-note">
              <FiShield />
              <p>
                This account is for contributing to the KCA platform.
                Registration does not automatically grant official
                KCA membership.
              </p>
            </div>

            {message && (
              <div
                className={`register-message ${messageType}`}
                role="status"
              >
                {message}
              </div>
            )}

            <button type="submit" className="register-submit">
              Create contributor account
              <FiArrowRight />
            </button>

          </form>

          <div className="register-login">
            <span>Already have a contributor account?</span>
            <Link to="/login">
              Sign in <FiArrowRight />
            </Link>
          </div>

          <div className="register-reader-note">
            <FiPenTool />
            <p>
              Just here to read? No account is needed.
              <Link to="/blogs"> Explore published stories.</Link>
            </p>
          </div>

          <footer className="register-footer">
            © {new Date().getFullYear()} Kenya Correspondents Association
          </footer>

        </div>
      </section>

    </main>
  );
}

export default Register;
