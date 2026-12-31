import c from '../config/invitation'
import { Fade, Mono, Rule } from './common'
export default function ClosingSection() {
  return <footer className="closing silk"><Fade>
    <Mono loading="lazy" className="shine" />
    <p className="script name">{c.short}</p>
    <p>Your gracious presence will make our celebration more special.</p><Rule />
    <p className="studio">{c.studio.name}<br />{c.studio.sub}<br />
      <a href={c.studio.url} target="_blank" rel="noreferrer">Instagram: {c.studio.handle}</a></p>
  </Fade></footer>
}
