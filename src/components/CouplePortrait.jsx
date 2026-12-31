import { motion } from 'framer-motion'
import c from '../config/invitation'
import { Img, Arch, Fade } from './common'
export default function CouplePortrait() {
  return <section className="portrait paper">
    <Fade className="niche"><Arch />
      <motion.div className="art" initial={{ scale: .93 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.4 }}>
        <Img src={c.images.couple} alt={`Illustration of ${c.short}`} loading="lazy" width="700" height="665" />
      </motion.div>
    </Fade>
    <Fade><p className="script caption">Together begins a beautiful forever.</p></Fade>
  </section>
}
