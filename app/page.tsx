import { Projects } from '@/components/projects'
import {
  Hero,
  SupportBlock,
  Stack,
  Trajectory,
  BlogSection,
  Contact,
  Footer,
  Nav,
} from '@/components/sections'

export default function Home() {
  return (
    <>
      <Nav current="inicio" />
      <div className="page-column">
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <SupportBlock />
          <Projects />
          <Stack />
          <Trajectory />
          <BlogSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
