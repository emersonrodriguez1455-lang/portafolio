import { Projects } from '@/components/projects'
import { About, Contact, Footer, Hero, Nav, Skills } from '@/components/sections'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
