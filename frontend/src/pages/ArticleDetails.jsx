
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiClock,
  FiBookOpen,
} from 'react-icons/fi';

import articles from '../data/articles';
import '../css/ArticleDetails.css';

function ArticleDetails() {
  const { slug } = useParams();

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="article-not-found">
        <FiBookOpen />
        <h1>Article not found</h1>
        <p>The article you're looking for may not exist.</p>
        <Link to="/blogs">Back to articles</Link>
      </main>
    );
  }

  const relatedArticles = articles.filter(
    (item) => item.id !== article.id
  );

  return (
    <main className="article-details-page">
      <Link to="/blogs" className="article-back-link">
        <FiArrowLeft />
        Back to articles
      </Link>

      <article className="article-full">
        <header className="article-full-header">
          <span className="article-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="article-full-excerpt">
            {article.excerpt}
          </p>

          <div className="article-full-meta">
            <div className="article-author-info">
              <div className="article-author-avatar">KCA</div>
              <div>
                <strong>{article.author}</strong>
                <span>{article.date}</span>
              </div>
            </div>

            <span className="article-read-time">
              <FiClock />
              {article.readTime}
            </span>
          </div>
        </header>

        <div className="article-full-divider" />

        <div className="article-full-content">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="article-end-note">
          <span>END OF ARTICLE</span>
          <FiBookOpen />
        </div>
      </article>

      <section className="related-articles">
        <div className="related-heading">
          <div>
            <span className="blogs-eyebrow">KEEP READING</span>
            <h2>Related articles</h2>
          </div>

          <Link to="/blogs">
            View all <FiArrowUpRight />
          </Link>
        </div>

        <div className="related-articles-grid">
          {relatedArticles.map((related) => (
            <Link
              to={`/blogs/${related.slug}`}
              className="related-article-card"
              key={related.id}
            >
              <span className="article-category">
                {related.category}
              </span>

              <h3>{related.title}</h3>

              <p>{related.excerpt}</p>

              <span className="related-read-link">
                Read article <FiArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="article-contribute">
        <div>
          <h2>Have a perspective to share?</h2>
          <p>
            Join the KCA contributor community and share your story.
          </p>
        </div>

        <Link to="/contribute">
          Contribute an article <FiArrowUpRight />
        </Link>
      </section>
    </main>
  );
}

export default ArticleDetails;
