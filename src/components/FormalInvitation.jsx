import c from '../config/invitation'
import { Fade, Rule, Mono, Arch } from './common'
export default function FormalInvitation() {
  const rows = [
    <Mono className="small" />,
    <div className="gurbani" lang="pa">{c.gurbani.map(l => <p key={l}>{l}</p>)}</div>,
    <Rule />,
    <p><em>With the blessings of Almighty</em></p>,
    <p className="host">{c.host[0]}<small>{c.host[1]}</small></p>,
    <p>{c.inviteLine}</p>,
    <h2 className="caps">SHAGUN CEREMONY</h2>,
    <p>{c.relation}</p>,
    <p className="name script">{c.groom}</p>, <p className="parents">({c.groomParents})</p>,
    <p className="script with">With</p>,
    <p className="name script">{c.bride}</p>, <p className="parents">({c.brideParents})</p>
  ]
  return <section className="formal paper" aria-label="Invitation"><div className="frame">
    <Arch />{rows.map((r, i) => <Fade key={i} delay={i < 4 ? i * .15 : 0}>{r}</Fade>)}
  </div></section>
}
