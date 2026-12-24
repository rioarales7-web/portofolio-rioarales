import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
const links = [['About','about'],['Skills','expertise'],['Projects','works'],['Experience','journey'],['Certificates','certificates'],['Contact','contact']]
export function Navbar({ data }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      const bottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = links.filter(([, id]) => document.getElementById(id)?.getBoundingClientRect().top <= 140)
      setActive(bottom ? 'contact' : passed.at(-1)?.[1] || '')
    }
    const onKey = e => e.key === 'Escape' && setOpen(false)
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('keydown', onKey)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey) }
  }, [])
  return <header className="navbar">
    <a className="brand" href="#home" aria-label={`${data.name}, ke beranda`}><img className="brand-photo" src={data.avatar} alt="" width="64" height="64" /></a>
    <nav id="menu" aria-label="Utama" className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <button type="button" className="menu-toggle" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>
}
