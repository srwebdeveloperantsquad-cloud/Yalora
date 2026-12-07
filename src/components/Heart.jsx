import { useStore } from '../lib/store.jsx'
export default function Heart({ id, className = '' }) {
  const { loved, toggleLoved } = useStore(); const on = loved.includes(id)
  return <button onClick={e => { e.preventDefault(); toggleLoved(id) }} aria-pressed={on} aria-label={on ? 'Remove from Loved' : 'Save to Loved'} className={className}>
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={on ? '#401c36' : 'none'} stroke="#401c36" strokeWidth="1.5"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg></button>
}
