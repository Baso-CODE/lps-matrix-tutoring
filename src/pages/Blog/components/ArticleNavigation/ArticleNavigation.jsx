import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { allArticles, categories } from "../../../../data/article/index.js";
import { programForCategory } from "../../../../seo/internal-links.js";
import "../../../../components/ProgramNavigation/ProgramNavigation.css";

export function ArticleDirectory() {
  return (
    <nav className="lps-link-panel" aria-label="Daftar seluruh artikel" data-seo-links="article-directory">
      <h2>Daftar Artikel Berdasarkan Program</h2>
      {categories.map(category => {
        const articles = allArticles.filter(article => article.categoryId === category.id);
        if (!articles.length) return null;
        return (
          <div key={category.id}>
            <h3>{category.name}</h3>
            <ul className="lps-link-grid">
              {articles.map(article => (
                <li key={article.slug}><Link to={"/blog/" + article.slug}>{article.title}</Link></li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function ArticleRelatedLinks({ categoryId, slug }) {
  const program = programForCategory(categoryId);
  const articles = allArticles.filter(article => article.categoryId === categoryId && article.slug !== slug).slice(0, 3);
  return (
    <nav className="lps-link-panel" aria-label="Program dan artikel terkait" data-seo-links="article-related">
      <h2>Pelajari lebih lanjut</h2>
      <ul className="lps-link-grid">
        {program && <li><Link to={program.path}>{program.label}</Link></li>}
        {articles.map(article => (
          <li key={article.slug}><Link to={"/blog/" + article.slug}>{article.title}</Link></li>
        ))}
        <li><Link to="/blog">Lihat semua artikel LPS Education</Link></li>
      </ul>
    </nav>
  );
}
ArticleRelatedLinks.propTypes = {
  categoryId: PropTypes.number,
  slug: PropTypes.string.isRequired,
};
