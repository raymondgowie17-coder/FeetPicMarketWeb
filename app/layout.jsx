
export const metadata = { title: 'FeetPicMarket', description: 'Caribbean creators marketplace - minimal frontend' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{fontFamily:'system-ui, Arial', background:'#0b0f14', color:'#e6eef6'}}>
        <div style={{maxWidth:860, margin:'40px auto', padding:'0 16px'}}>{children}</div>
      </body>
    </html>
  )
}
