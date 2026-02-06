import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Pages.css';
import '../styles/Blog.css';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

const BlogPage: React.FC = () => {
  const articles: Article[] = [
    {
      id: 'cryptocurrency-investment-guide',
      title: 'Complete Guide to Cryptocurrency Investment in 2026',
      excerpt: 'Learn the fundamentals of cryptocurrency investing and how to build a diversified digital asset portfolio with confidence...',
      author: 'John Mitchell',
      date: 'Feb 3, 2026',
      category: 'Investment Guide',
      image: '🪙',
      readTime: '8 min read',
    },
    {
      id: 'stock-market-trends',
      title: 'Market Trends to Watch: Analysis of Global Stock Markets',
      excerpt: 'Explore the latest trends shaping global financial markets and discover opportunities for strategic portfolio positioning...',
      author: 'Sarah Anderson',
      date: 'Feb 1, 2026',
      category: 'Market Analysis',
      image: '📈',
      readTime: '7 min read',
    },
    {
      id: 'retirement-planning-strategies',
      title: 'Smart Retirement Planning Strategies for Every Age',
      excerpt: 'Discover proven retirement planning strategies tailored to your age and financial goals. Start your journey to financial freedom...',
      author: 'Michael Chen',
      date: 'Jan 28, 2026',
      category: 'Retirement',
      image: '🏖️',
      readTime: '10 min read',
    },
    {
      id: 'dividend-income-investing',
      title: 'Building Wealth Through Dividend Income Investing',
      excerpt: 'Understand how dividend stocks can generate consistent passive income. Learn selection criteria and portfolio strategies...',
      author: 'Emily Rodriguez',
      date: 'Jan 25, 2026',
      category: 'Income Strategies',
      image: '💰',
      readTime: '9 min read',
    },
    {
      id: 'risk-management-defense',
      title: 'Risk Management: Defending Your Investment Portfolio',
      excerpt: 'Master the art of hedging and diversification. Learn essential risk management techniques used by professional investors...',
      author: 'John Mitchell',
      date: 'Jan 22, 2026',
      category: 'Risk Management',
      image: '🛡️',
      readTime: '8 min read',
    },
    {
      id: 'emerging-markets-opportunities',
      title: 'Emerging Markets: Opportunities in Global Growth',
      excerpt: 'Explore high-growth opportunities in emerging markets. Learn how to identify and invest in the economies of tomorrow...',
      author: 'Sarah Anderson',
      date: 'Jan 19, 2026',
      category: 'Global Markets',
      image: '🌍',
      readTime: '10 min read',
    },
  ];

  return (
    <div className="page blog-page">
      <section className="page-header">
        <div className="container">
          <h1>Blog & Insights</h1>
          <p>Expert financial advice, market analysis, and investment strategies</p>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-grid">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="article-card"
              >
                <div className="article-image">
                  <div className="image-icon">{article.image}</div>
                </div>
                <div className="article-content">
                  <div className="article-meta">
                    <span className="category-badge">{article.category}</span>
                    <span className="read-time">{article.readTime}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <div className="article-footer">
                    <div className="author-info">
                      <span className="author-name">{article.author}</span>
                      <span className="article-date">{article.date}</span>
                    </div>
                    <div className="read-more">
                      Read More <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;