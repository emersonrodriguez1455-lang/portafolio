import { Projects } from '@/components/projects'
import { About, Contact, Footer, Hero, Nav, Skills } from '@/components/sections'
import { RuntimeOpt } from '@/components/runtime-opt'

export default function Home() {
  return (
    <>
      <RuntimeOpt />
      <Nav />
      <main id="contenido" tabIndex={-1}>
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
