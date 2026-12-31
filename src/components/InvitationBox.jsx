import { useState, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import c from '../config/invitation'
import { Mono } from './common'
const ease = [.45, 0, .2, 1]
export default function InvitationBox({ onOpen, onDone }) {
  const [open, set] = useState(false), done = useRef(false), calm = useReducedMotion()
  const finish = () => { if (!done.current) { done.current = true; onDone() } }
  const go = () => {
    if (open || done.current) return
    set(true)
    onOpen()
    window.setTimeout(finish, calm ? 350 : 2850)
  }
  const anim = open && !calm
  return (
    <motion.section className="opening" exit={{ opacity: 0 }} transition={{ duration: .15 }}>
      <motion.div
        className="box"
        animate={anim ? { y: [0, 4, -10], scale: [1, 1.012, 1.018] } : {}}
        transition={{ duration: 2.65, times: [0, .15, 1], ease }}
      >
        <div className="tray"><span className="tray-edge" /></div>
        <motion.div className="card" aria-hidden="true" initial={{ opacity: 0 }}
          animate={anim ? {
            opacity: [0, 1, 1, 1],
            y: [18, 0, -12, '-105%'],
            scale: [1, 1, 1.01, 1.02],
            rotateZ: [0, 0, -.2, 0]
          } : {}}
          transition={{ duration: 2.15, times: [0, .12, .34, 1], ease, opacity: { duration: .55, times: [0, .35, .7, 1] } }}>
          <div className="card-inlay"><Mono /><p className="script">{c.short}</p><p>Shagun Ceremony</p></div>
        </motion.div>
        <motion.div className="lid" style={{ transformOrigin: '50% 0%' }}
          animate={anim ? { rotateX: [-2, 118], y: [0, -7], filter: ['brightness(1)', 'brightness(.98)'] } : {}}
          transition={{ duration: 1.05, delay: .08, ease }}>
          <div className="lid-inlay"><Mono /><h1 className="script">{c.short}</h1><p>Shagun Ceremony</p></div>
          <button className="btn" onClick={go} disabled={open}>Open Invitation</button>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
