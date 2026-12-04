import Contact from '@/components/sections/Contact'
import Experience from '@/components/sections/Experience'
import Footer from '@/components/sections/Footer'
import Hero from '@/components/sections/Hero'
import Navigation from '@/components/sections/Navigation'
import Projects from '@/components/sections/Projects'
import Blog from '@/components/sections/Blog'
import type { BlogPostSummary } from '@/lib/blog-types'

type AppProps = {
  posts: BlogPostSummary[]
}

function App({ posts }: AppProps) {
  return (
    <div className="portfolio">
      <a href="#main-content" className="site-skip-link">
        Skip to content
      </a>
      <Navigation page="home" />
      <main id="main-content" className="portfolio-frame" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Blog posts={posts} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
