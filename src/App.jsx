import { useState, useRef } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import c from './config/invitation'
import { asset } from './components/common'
import InvitationBox from './components/InvitationBox'
import FormalInvitation from './components/FormalInvitation'
import CouplePortrait from './components/CouplePortrait'
import CeremonyDetails from './components/CeremonyDetails'
import CountdownSection from './components/CountdownSection'
import RSVPSection from './components/RSVPSection'
import ClosingSection from './components/ClosingSection'
import MusicControl from './components/MusicControl'
export default function App() {
  const [opened, setOpened] = useState(false), [playing, setPlaying] = useState(false), [ok, setOk] = useState(!!c.music)
  const audio = useRef(null)
  const play = () => { const a = audio.current; if (a) { a.volume = .3; a.play().catch(() => {}) } }
  return <MotionConfig reducedMotion="user">
    {ok && <audio ref={audio} src={asset(c.music)} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setOk(false)} />}
    <AnimatePresence mode="wait">
      {!opened ? <InvitationBox key="box" onOpen={play} onDone={() => { window.scrollTo(0, 0); setOpened(true) }} />
        : <motion.main key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .28, ease: [.45, 0, .2, 1] }}>
          <FormalInvitation /><CouplePortrait /><CountdownSection /><CeremonyDetails /><RSVPSection /><ClosingSection />
        </motion.main>}
    </AnimatePresence>
    {opened && ok && <MusicControl playing={playing} toggle={() => playing ? audio.current.pause() : play()} />}
  </MotionConfig>
}
