
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiPenTool,
  FiUserCheck,
  FiBookOpen,
  FiShield,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';

import '../css/Contribute.css';

function Contribute() {
  return (
    <main className="contribute-page">

      <section className="contribute-hero">
        <div className="contribute-hero-content">
          <span className="contribute-eyebrow">
            THE KCA CONTRIBUTOR COMMUNITY
          </span>

          <h1>
            Every voice has
            <span> a story worth telling.</span>
          </h1>

          <p>
            Share your knowledge, experiences and perspectives
            with a community committed to meaningful journalism
            and storytelling across Kenya.
          </p>

          <div className="contribute-hero-actions">
            <Link to="/register" className="contribute-primary-btn">
              Start contributing <FiArrowRight />
            </Link>

            <Link to="/login" className="contribute-secondary-btn">
              Already registered? Sign in
            </Link>
          </div>
        </div>

        <div className="contribute-hero-visual">
          <div className="contribute-image">
            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000"
              alt="Writer working on a story"
            />
          </div>

          <div className="contribute-image-caption">
            <FiPenTool />
            <span>Your perspective matters.</span>
          </div>
        </div>
      </section>

      <section className="contribute-welcome">
        <div>
          <span className="contribute-eyebrow">GETTING STARTED</span>
          <h2>How would you like to contribute?</h2>
          <p>
            Whether you're already part of KCA or discovering
            our platform for the first time, there's a place
            for your voice.
          </p>
        </div>

        <div className="contribute-options">

          <article className="contribute-option">
            <div className="contribute-option-icon">
              <FiUserCheck />
            </div>

            <span className="contribute-option-label">
              EXISTING CONTRIBUTORS
            </span>

            <h3>Welcome back.</h3>

            <p>
              Already have a KCA contributor account?
              Sign in to access your account and continue
              working on your articles.
            </p>

            <Link to="/login">
              Sign in to your account <FiArrowRight />
            </Link>
          </article>

          <article className="contribute-option featured">
            <div className="contribute-option-icon">
              <FiPenTool />
            </div>

            <span className="contribute-option-label">
              NEW CONTRIBUTORS
            </span>

            <h3>Start your journey.</h3>

            <p>
              Interested in blogging and sharing your ideas?
              Create a contributor account and start submitting
              stories to KCA.
            </p>

            <Link to="/register">
              Create an account <FiArrowRight />
            </Link>
          </article>

        </div>
      </section>

      <section className="contribute-open">
        <div className="contribute-open-icon">
          <FiUsers />
        </div>

        <div>
          <span className="contribute-eyebrow">AN OPEN COMMUNITY</span>
          <h2>You don't have to be a KCA member to contribute.</h2>
          <p>
            Our contributor platform welcomes existing KCA
            members and anyone interested in blogging.
            You can register and share your perspective without
            being an official association member.
          </p>
        </div>
      </section>

      <section className="contribute-process">
        <div className="contribute-section-heading">
          <span className="contribute-eyebrow">YOUR CONTRIBUTOR JOURNEY</span>
          <h2>From your idea to a published story.</h2>
          <p>
            A straightforward process that gives every submission
            the attention it deserves.
          </p>
        </div>

        <div className="contribute-steps">
          <article>
            <span>01</span>
            <FiUsers />
            <h3>Create an account</h3>
            <p>Register as a contributor and set up your profile.</p>
          </article>

          <article>
            <span>02</span>
            <FiPenTool />
            <h3>Write your story</h3>
            <p>Prepare an article and submit it through the platform.</p>
          </article>

          <article>
            <span>03</span>
            <FiShield />
            <h3>Editorial review</h3>
            <p>Your submission is reviewed by the KCA administrators.</p>
          </article>

          <article>
            <span>04</span>
            <FiBookOpen />
            <h3>Get published</h3>
            <p>Once approved, your story becomes available to readers.</p>
          </article>
        </div>
      </section>

      <section className="contribute-guidelines">
        <FiCheckCircle />
        <div>
          <h3>Every submission goes through review.</h3>
          <p>
            Creating a contributor account does not automatically
            publish your articles. KCA administrators review
            submissions before they appear publicly.
          </p>
        </div>
      </section>

      <section className="contribute-bottom">
        <span className="contribute-eyebrow">YOUR VOICE MATTERS</span>
        <h2>Have something worth sharing?</h2>
        <p>
          Take the first step and become part of the KCA
          contributor community.
        </p>

        <Link to="/register">
          Become a contributor <FiArrowRight />
        </Link>
      </section>

    </main>
  );
}

export default Contribute;
