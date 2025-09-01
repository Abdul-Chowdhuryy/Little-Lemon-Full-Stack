
import React, {useEffect, useState} from 'react'

export default function App(){
  const [reservations, setReservations] = useState([])
  const [form, setForm] = useState({name:'',date:'',time:'',guests:2})

  useEffect(()=>{ fetch('/api/reservations').then(r=>r.json()).then(setReservations).catch(()=>{}) },[])

  function submit(e){
    e.preventDefault()
    fetch('/api/reservations', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)})
      .then(r=>r.json()).then(nr=> setReservations([nr, ...reservations]))
      setForm({name:'',date:'',time:'',guests:2})
  }

  return (
    <div style={{fontFamily:'system-ui',padding:20}}>
      <h1>Little Lemon — Fullstack</h1>
      <form onSubmit={submit} style={{display:'grid',gap:8,maxWidth:360}}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
        <input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} required />
        <input type="number" min="1" max="10" value={form.guests} onChange={e=>setForm({...form,guests:Number(e.target.value)})} />
        <button type="submit">Reserve</button>
      </form>
      <h2>Reservations</h2>
      <ul>{reservations.map(r => <li key={r.id}>{r.name} — {r.date} {r.time} ({r.guests})</li>)}</ul>
    </div>
  )
}
