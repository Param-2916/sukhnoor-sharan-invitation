import { Volume2, VolumeX } from 'lucide-react'
export default function MusicControl({ playing, toggle }) {
  return <button className="music" onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Volume2 size={20} /> : <VolumeX size={20} />}</button>
}
