import { Projects } from '@/components/projects'
import { About, Contact, Footer, Hero, Marquee, Nav, Skills } from '@/components/sections'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Marquee />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
