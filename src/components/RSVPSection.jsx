import { Phone, MessageCircle } from 'lucide-react'
import c from '../config/invitation'
import { Fade, Rule, Arch } from './common'
export default function RSVPSection() {
  return <section className="rsvp paper"><Fade className="frame silk">
    <Arch />
    <h2 className="script">With Warm Regards</h2>{c.families.map(f => <p key={f}>{f}</p>)}<Rule />
    <h2>RSVP</h2>
    {c.phones.map(p => { const n = p.replace(/\D/g, ''); return <div className="phone" key={p}>
      <span>{p}</span>
      <a href={`tel:+${n}`} aria-label={`Call ${p}`}><Phone size={18} /></a>
      <a href={`https://wa.me/${n}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${p}`}><MessageCircle size={18} /></a>
    </div> })}
    {c.littleStars.confirmed && <><Rule /><h2 className="script">Little Stars</h2><p>{c.littleStars.names}</p></>}
  </Fade></section>
}
