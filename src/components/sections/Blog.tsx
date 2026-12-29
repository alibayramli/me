import type { BlogPostSummary } from '@/lib/blog-types'
import { formatBlogDate } from '@/lib/blog-format'
import { withBasePath } from '@/lib/portfolio-data'

type BlogProps = {
  post: BlogPostSummary
}

const Blog = ({ post }: BlogProps) => {
  return (
    <section id="blog" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2>Blog</h2>
        <a
          href={withBasePath('blog/')}
          data-umami-event="blog-index-open"
          data-umami-event-placement="home-blog-header"
        >
          All posts
        </a>
      </div>

      <article className="portfolio-post">
        <div className="portfolio-meta">
          <time dateTime={post.publishDate}>{formatBlogDate(new Date(post.publishDate))}</time>
          <span>{post.readingMinutes} min read</span>
        </div>
        <div>
          <h3>
            <a
              href={post.url}
              data-umami-event="article-open"
              data-umami-event-article={post.url}
              data-umami-event-placement="home-latest"
            >
              {post.title}
            </a>
          </h3>
          <p>{post.description}</p>
        </div>
      </article>
    </section>
  )
}

export default Blog
