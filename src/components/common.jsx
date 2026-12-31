import { useState } from 'react'
import { motion } from 'framer-motion'
import c from '../config/invitation'
export const asset = p => import.meta.env.BASE_URL + p
export function Img({ src, ...p }) {
  const [bad, set] = useState(false)
  return bad ? null : <img src={asset(src)} onError={() => set(true)} {...p} />
}
export const Mono = p => <Img src={c.images.monogram} alt="S S monogram" width="800" height="800" {...p} />
export const Fade = ({ children, delay = 0, ...p }) =>
  <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: 1.1, delay }} {...p}>{children}</motion.div>
export const Rule = () => <div className="rule" aria-hidden="true"><i /></div>
const d = 'M2 148V26Q2 16 12 16Q12 7 22 9Q30 2 40 4Q45 1 50 2Q55 1 60 4Q70 2 78 9Q88 7 88 16Q98 16 98 26V148Z'
export const Arch = () => <svg className="arch-line" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
  <path d={d} /><path d={d} transform="translate(2.5 3.5) scale(.95 .955)" /></svg>
