import content from '@/content/content.json'
import { Cajetin } from '@/components/pliego'

export function Pie() {
  return (
    <footer className="pie">
      <Cajetin celdas={content.footer} tono="oscuro" className="cajetin-pie" />
    </footer>
  )
}
