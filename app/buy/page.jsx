
'use client'
import { useEffect, useState } from 'react'
export default function Buy() {
  const [listings, setListings] = useState([]);
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:10000';
  useEffect(() => { fetch(`${api}/listings`).then(r=>r.json()).then(d=>setListings(d.listings||[])).catch(()=>setListings([])); }, [api]);
  return (
    <main>
      <h1 style={{fontSize:28, marginBottom:8}}>Browse Listings (Demo)</h1>
      <p style={{opacity:.8, marginBottom:24}}>This page calls <code>/listings</code> on your API.</p>
      <div style={{display:'grid', gap:12}}>
        {(listings.length===0) && <div style={{opacity:.8}}>No listings yet.</div>}
        {listings.map((x, i) => (
          <div key={i} style={{padding:16, background:'#111827', borderRadius:12,border:'1px solid #243045'}}>
            <div style={{fontWeight:600}}>{x.title||'Listing'}</div>
            <div style={{opacity:.8}}>${x.price||'—'}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
