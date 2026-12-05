import { Nav } from '@/components/nav'
import { Pie } from '@/components/pie'
import { Api, Contacto, Escritos, Hero, Metodo, Proyectos, Sobre } from '@/components/portada'

export default function Home() {
  return (
    <>
      <Nav home />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Proyectos />
        <Sobre />
        <Metodo />
        <Escritos />
        <Api />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}
