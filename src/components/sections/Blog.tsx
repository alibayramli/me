import type { BlogPostSummary } from '@/lib/blog-types'
import { formatBlogDate } from '@/lib/blog-format'
import { withBasePath } from '@/lib/portfolio-data'

type BlogProps = {
  posts: BlogPostSummary[]
}

const Blog = ({ posts }: BlogProps) => {
  const latestPost = posts[0]

  if (!latestPost) {
    return null
  }

  return (
    <section id="blog" className="portfolio-section portfolio-writing">
      <div className="portfolio-section-heading">
        <h2>Writing</h2>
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
          <time dateTime={latestPost.publishDate}>
            {formatBlogDate(new Date(latestPost.publishDate))}
          </time>
          <span>{latestPost.readingMinutes} min read</span>
        </div>
        <div>
          <h3>
            <a
              href={latestPost.url}
              data-umami-event="article-open"
              data-umami-event-article={latestPost.url}
              data-umami-event-placement="home-latest"
            >
              {latestPost.title}
            </a>
          </h3>
          <p>{latestPost.description}</p>
        </div>
      </article>
    </section>
  )
}

export default Blog
