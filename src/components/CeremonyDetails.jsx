import { MapPin } from 'lucide-react'
import c from '../config/invitation'
import { Fade, Rule, Arch } from './common'
export default function CeremonyDetails() {
  const [, num, month, year] = c.date.match(/(\d+\w+) (\w+) (\d+)/) || [0, c.date]
  return <section className="ceremony silk"><div className="frame">
    <Arch />
    <h2 className="caps">Shagun Ceremony</h2><Rule />
    <Fade><p className="big">{c.day}</p></Fade>
    <Fade delay={.3}><p className="date" aria-label={c.date}><b>{num}</b><span>{month} {year}</span></p></Fade>
    <Fade delay={.6}><p>{c.time}</p></Fade><Rule />
    <h3>{c.venue}</h3><p>{c.address}</p>
    <a className="btn" href={c.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> Get Directions</a>
  </div></section>
}
