import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/600.css'
import './styles.css'
import App from './App'

function showErr(msg) {
  const el = document.getElementById('root')
  if (el) el.innerHTML = `<pre style="color:#ff6b6b;background:#111;padding:16px;white-space:pre-wrap;font-size:13px;">${msg}</pre>`
}
window.addEventListener('error', (e) => showErr(e.message + '\n' + (e.error?.stack || '')))
window.addEventListener('unhandledrejection', (e) => showErr(String(e.reason)))

createRoot(document.getElementById('root')).render(<App />)
