
async function getHealth() {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:10000';
  try {
    const res = await fetch(`${api}/health`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Bad status');
    return await res.json();
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
export default async function Page() {
  const health = await getHealth();
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:10000';
  return (
    <main>
      <h1 style={{fontSize:36, marginBottom:8}}>FeetPicMarket</h1>
      <p style={{opacity:.8, marginBottom:24}}>Minimal frontend (Next.js) connected to your API.</p>
      <div style={{display:'grid', gap:12}}>
        <div style={{padding:16, background:'#111827', borderRadius:12,border:'1px solid #243045'}}>
          <div style={{fontWeight:600, marginBottom:8}}>API URL</div>
          <code>{api}</code>
        </div>
        <div style={{padding:16, background:'#111827', borderRadius:12,border:'1px solid #243045'}}>
          <div style={{fontWeight:600, marginBottom:8}}>Health</div>
          <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(health, null, 2)}</pre>
        </div>
        <a href="/buy" style={{padding:'12px 16px', background:'#2563eb', color:'white', borderRadius:10, textDecoration:'none', width:140, textAlign:'center'}}>Open Demo</a>
      </div>
    </main>
  );
}
