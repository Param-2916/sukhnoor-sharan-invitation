import { useEffect, useState } from 'react'
import { Fade } from './common'

const target = new Date('2027-01-31T19:00:00+05:30').getTime()

function remaining() {
  const total = Math.max(0, target - Date.now())
  return {
    days: Math.floor(total / 86400000),
    hours: Math.floor((total / 3600000) % 24),
    minutes: Math.floor((total / 60000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

export default function CountdownSection() {
  const [time, setTime] = useState(remaining)
  useEffect(() => {
    const timer = window.setInterval(() => setTime(remaining()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const ended = target - Date.now() <= 0
  const units = [['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Minutes'], ['seconds', 'Seconds']]
  return <section className="countdown silk">
    <Fade className="countdown-inner">
      <p className="eyebrow">31 January 2027</p>
      <h2>The Celebration Begins</h2>
      <p className="countdown-subtitle">Counting down to our special moment.</p>
      {ended ? <p className="countdown-ended" role="status">The celebration has begun!</p> :
        <div className="countdown-grid">
          {units.map(([key, label]) => <div className="countdown-unit" key={key}>
            <span className="countdown-number">{String(time[key]).padStart(2, '0')}</span>
            <span className="countdown-label">{label}</span>
          </div>)}
        </div>}
    </Fade>
  </section>
}
